import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { Pool } from 'pg';
import { describe, expect, it, vi } from 'vitest';
import {
  parseMigrationFilename,
  runMigrations,
  sha256,
  verifyMigrationChecksums,
} from './migrator.js';

function createMockPool(
  appliedRows: Array<{
    version: string;
    name: string;
    checksum: string;
    applied_at: Date;
  }> = [],
) {
  const executedSql: string[] = [];
  const clientQuery = vi.fn(async (sql: string) => {
    executedSql.push(sql);
    if (sql.includes('FROM schema_migrations')) {
      return { rows: appliedRows };
    }
    return { rows: [] };
  });
  const release = vi.fn();

  const pool = {
    connect: vi.fn(async () => ({ query: clientQuery, release })),
    query: vi.fn(async (sql: string) => {
      executedSql.push(sql);
      if (sql.includes('FROM schema_migrations')) {
        return { rows: appliedRows };
      }
      return { rows: [] };
    }),
    end: vi.fn(async () => undefined),
  } as unknown as Pool;

  return { pool, clientQuery, release, executedSql };
}

describe('SQL Migration Runner', () => {
  it('parses valid migration filenames and rejects malformed ones', () => {
    expect(parseMigrationFilename('0001_initial_foundation.sql')).toEqual({
      version: '0001',
      name: 'initial_foundation',
    });
    expect(() => parseMigrationFilename('invalid.sql')).toThrow(
      /Invalid migration filename/,
    );
  });

  it('applies pending SQL migrations inside transactions with advisory locks', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'df-mig-'));
    try {
      await fs.writeFile(
        path.join(tmpDir, '0001_test.sql'),
        'CREATE TABLE IF NOT EXISTS t (id INT PRIMARY KEY);',
      );

      const { pool, executedSql, release } = createMockPool([]);
      const applied = await runMigrations(pool, tmpDir);

      expect(applied).toEqual(['0001_test.sql']);
      expect(executedSql.some((q) => q.includes('pg_advisory_lock'))).toBe(true);
      expect(executedSql.some((q) => q === 'BEGIN')).toBe(true);
      expect(executedSql.some((q) => q === 'COMMIT')).toBe(true);
      expect(executedSql.some((q) => q.includes('pg_advisory_unlock'))).toBe(true);
      expect(release).toHaveBeenCalledTimes(1);
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });

  it('rejects edited migrations via SHA-256 checksum verification', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'df-mig-chk-'));
    try {
      await fs.writeFile(path.join(tmpDir, '0001_test.sql'), 'SELECT 2;');
      const { pool } = createMockPool([
        {
          version: '0001',
          name: 'test',
          checksum: sha256('SELECT 1;'),
          applied_at: new Date(),
        },
      ]);

      await expect(verifyMigrationChecksums(pool, tmpDir)).rejects.toThrow(
        /Checksum verification failed/,
      );
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });
});
