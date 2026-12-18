import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';
import { getDatabaseConfig } from '../config/database.js';
import { getEnv } from '../config/env.js';

const MIGRATION_LOCK_KEY = 74839201;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '../../../..');
const MIGRATIONS_DIR = path.join(REPO_ROOT, 'database', 'migrations');
const SEEDS_DIR = path.join(REPO_ROOT, 'database', 'seeds');

export interface AppliedMigration {
  version: string;
  name: string;
  checksum: string;
  applied_at: Date;
}

export function sha256(content: string): string {
  return crypto.createHash('sha256').update(content, 'utf8').digest('hex');
}

export function parseMigrationFilename(filename: string): {
  version: string;
  name: string;
} {
  const match = /^(\d+)_(.+)\.sql$/.exec(filename);
  if (!match || !match[1] || !match[2]) {
    throw new Error(
      `Invalid migration filename "${filename}". Expected "<digits>_<name>.sql".`,
    );
  }
  return { version: match[1], name: match[2] };
}

async function ensureMigrationsTable(pool: Pool): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version VARCHAR(32) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      checksum VARCHAR(64) NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

function createMigrationPool(): Pool {
  const dbConfig = getDatabaseConfig();
  return new Pool({
    connectionString: dbConfig.migrationConnectionString,
    max: 2,
    connectionTimeoutMillis: dbConfig.connectionTimeoutMillis,
    ssl: dbConfig.ssl,
  });
}

export async function runMigrations(
  poolOverride?: Pool,
  migrationsDir: string = MIGRATIONS_DIR,
): Promise<string[]> {
  const pool = poolOverride ?? createMigrationPool();
  const appliedNow: string[] = [];
  const client = await pool.connect();

  try {
    await client.query('SELECT pg_advisory_lock($1)', [MIGRATION_LOCK_KEY]);
    await ensureMigrationsTable(pool);

    const existingResult = await client.query<AppliedMigration>(
      'SELECT version, name, checksum, applied_at FROM schema_migrations ORDER BY version ASC',
    );
    const existingByVersion = new Map(
      existingResult.rows.map((row) => [row.version, row]),
    );

    const entries = await fs.readdir(migrationsDir);
    const sqlFiles = entries.filter((f) => f.endsWith('.sql')).sort();

    for (const file of sqlFiles) {
      const { version, name } = parseMigrationFilename(file);
      const sql = await fs.readFile(path.join(migrationsDir, file), 'utf8');
      const checksum = sha256(sql);
      const existing = existingByVersion.get(version);

      if (existing) {
        if (existing.checksum !== checksum) {
          throw new Error(
            `Checksum mismatch for already-applied migration ${file}. Forward-only migrations must never be edited after deployment.`,
          );
        }
        continue;
      }

      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query(
          'INSERT INTO schema_migrations (version, name, checksum) VALUES ($1, $2, $3)',
          [version, name, checksum],
        );
        await client.query('COMMIT');
        appliedNow.push(file);
        console.info(`[migrator] Applied ${file}`);
      } catch (err) {
        await client.query('ROLLBACK').catch(() => undefined);
        throw err;
      }
    }

    return appliedNow;
  } finally {
    await client
      .query('SELECT pg_advisory_unlock($1)', [MIGRATION_LOCK_KEY])
      .catch(() => undefined);
    client.release();
    if (!poolOverride) {
      await pool.end();
    }
  }
}

export async function getMigrationStatus(
  poolOverride?: Pool,
  migrationsDir: string = MIGRATIONS_DIR,
): Promise<{
  applied: AppliedMigration[];
  pending: string[];
}> {
  const pool = poolOverride ?? createMigrationPool();

  try {
    await ensureMigrationsTable(pool);
    const appliedResult = await pool.query<AppliedMigration>(
      'SELECT version, name, checksum, applied_at FROM schema_migrations ORDER BY version ASC',
    );
    const appliedVersions = new Set(appliedResult.rows.map((r) => r.version));
    const files = (await fs.readdir(migrationsDir))
      .filter((f) => f.endsWith('.sql'))
      .sort();
    const pending = files.filter(
      (f) => !appliedVersions.has(parseMigrationFilename(f).version),
    );
    return { applied: appliedResult.rows, pending };
  } finally {
    if (!poolOverride) {
      await pool.end();
    }
  }
}

export async function verifyMigrationChecksums(
  poolOverride?: Pool,
  migrationsDir: string = MIGRATIONS_DIR,
): Promise<{ verified: number; pending: number }> {
  const pool = poolOverride ?? createMigrationPool();

  try {
    await ensureMigrationsTable(pool);
    const appliedResult = await pool.query<AppliedMigration>(
      'SELECT version, name, checksum, applied_at FROM schema_migrations ORDER BY version ASC',
    );
    const existingByVersion = new Map(
      appliedResult.rows.map((row) => [row.version, row]),
    );
    const files = (await fs.readdir(migrationsDir))
      .filter((f) => f.endsWith('.sql'))
      .sort();

    let verified = 0;
    let pending = 0;
    for (const file of files) {
      const { version } = parseMigrationFilename(file);
      const existing = existingByVersion.get(version);
      if (!existing) {
        pending += 1;
        continue;
      }
      const sql = await fs.readFile(path.join(migrationsDir, file), 'utf8');
      if (existing.checksum !== sha256(sql)) {
        throw new Error(`Checksum verification failed for migration ${file}`);
      }
      verified += 1;
    }

    return { verified, pending };
  } finally {
    if (!poolOverride) {
      await pool.end();
    }
  }
}

export async function runSeeds(
  poolOverride?: Pool,
  seedsDir: string = SEEDS_DIR,
): Promise<string[]> {
  const env = getEnv();
  if (env.NODE_ENV === 'production') {
    throw new Error('Refusing to run development seeds in production.');
  }

  const pool = poolOverride ?? createMigrationPool();
  const executed: string[] = [];
  const client = await pool.connect();

  try {
    const files = (await fs.readdir(seedsDir)).filter((f) => f.endsWith('.sql')).sort();
    for (const file of files) {
      const sql = await fs.readFile(path.join(seedsDir, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('COMMIT');
        executed.push(file);
        console.info(`[seeder] Executed ${file}`);
      } catch (err) {
        await client.query('ROLLBACK').catch(() => undefined);
        throw err;
      }
    }
    return executed;
  } finally {
    client.release();
    if (!poolOverride) {
      await pool.end();
    }
  }
}

async function main() {
  const command = process.argv[2] ?? 'up';

  if (command === 'up') {
    const applied = await runMigrations();
    console.info(
      applied.length === 0
        ? '[migrator] Database is up to date.'
        : `[migrator] Applied ${applied.length} migration(s).`,
    );
    return;
  }

  if (command === 'status') {
    const status = await getMigrationStatus();
    console.info(
      '[migrator] Applied:',
      status.applied.map((a) => `${a.version}_${a.name}`),
    );
    console.info('[migrator] Pending:', status.pending);
    return;
  }

  if (command === 'verify') {
    const summary = await verifyMigrationChecksums();
    console.info(
      `[migrator] Verified ${summary.verified} applied migration(s), ${summary.pending} pending.`,
    );
    return;
  }

  if (command === 'seed') {
    const seeded = await runSeeds();
    console.info(`[seeder] Executed ${seeded.length} seed file(s).`);
    return;
  }

  throw new Error(
    `Unknown migrator command "${command}". Use: up | status | verify | seed`,
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  main().catch((err) => {
    console.error('[migrator] Failed:', err);
    process.exit(1);
  });
}
