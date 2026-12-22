/**
 * Safe PostgreSQL database bootstrap script for existing PostgreSQL servers.
 * Creates the target application database ONLY if it does not already exist.
 * Never drops, resets, or overwrites an existing database or user data.
 *
 * Usage:
 *   npx tsx database/scripts/bootstrap-db.ts
 *
 * Required env vars:
 *   POSTGRES_HOST, POSTGRES_PORT, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB
 */
import 'dotenv/config';
import { Client } from 'pg';

function assertSafeIdentifier(value: string, label: string): string {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value)) {
    throw new Error(`Invalid PostgreSQL identifier for ${label}: "${value}"`);
  }
  return value;
}

async function bootstrapDatabase(): Promise<void> {
  const host = process.env.POSTGRES_HOST ?? '127.0.0.1';
  const port = Number(process.env.POSTGRES_PORT ?? 5432);
  const adminUser = process.env.POSTGRES_ADMIN_USER ?? process.env.POSTGRES_USER ?? 'postgres';
  const adminPassword = process.env.POSTGRES_ADMIN_PASSWORD ?? process.env.POSTGRES_PASSWORD;
  const adminDb = process.env.POSTGRES_ADMIN_DB ?? 'postgres';
  const targetDb = assertSafeIdentifier(process.env.POSTGRES_DB ?? 'demandflow', 'POSTGRES_DB');

  if (!adminPassword) {
    throw new Error('POSTGRES_PASSWORD (or POSTGRES_ADMIN_PASSWORD) must be set.');
  }

  const client = new Client({
    host,
    port,
    user: adminUser,
    password: adminPassword,
    database: adminDb,
    connectionTimeoutMillis: 10_000,
  });

  await client.connect();
  try {
    const check = await client.query<{ exists: boolean }>(
      'SELECT EXISTS (SELECT 1 FROM pg_database WHERE datname = $1) AS exists',
      [targetDb],
    );

    if (check.rows[0]?.exists) {
      console.info(`[bootstrap] Database "${targetDb}" already exists — no changes made.`);
      return;
    }

    await client.query(`CREATE DATABASE "${targetDb}"`);
    console.info(`[bootstrap] Created database "${targetDb}".`);
  } finally {
    await client.end();
  }
}

bootstrapDatabase().catch((err) => {
  console.error('[bootstrap] Failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
