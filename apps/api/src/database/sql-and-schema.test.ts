import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

vi.mock('./pool.js', () => ({
  query: vi.fn(async () => ({ rows: [] })),
  withTransaction: vi.fn(),
  verifyDatabaseConnection: vi.fn(async () => ({
    serverTime: '2026-01-01T00:00:00.000Z',
    latencyMs: 1.0,
  })),
  getPoolMetrics: vi.fn(() => ({
    totalCount: 1,
    idleCount: 1,
    waitingCount: 0,
    maxConnections: 10,
    totalQueries: 0,
    failedQueries: 0,
    lastQueryLatencyMs: null,
  })),
  closePool: vi.fn(async () => undefined),
}));

import { createApp } from '../app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../../..');

describe('SQL Query Safety & Schema Constraints Audit', () => {
  it('blocks SQL injection attempts at validation layer before reaching database', async () => {
    const app = createApp();
    const res = await request(app).post('/api/v1/records').send({
      slug: "ok'; DROP TABLE system_records;--",
      title: 'Inject Attempt',
    });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects oversized payload objects (>50 keys) to prevent validation DoS', async () => {
    const app = createApp();
    const oversized: Record<string, string> = {};
    for (let i = 0; i < 55; i += 1) {
      oversized[`k${i}`] = 'v';
    }

    const res = await request(app).post('/api/v1/records').send({
      slug: 'valid-slug',
      title: 'Valid Title',
      payload: oversized,
    });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('uses parameterized queries and zero Prisma/ORM imports in API source', () => {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, 'apps', 'api', 'package.json'), 'utf8'),
    ) as { dependencies?: Record<string, string> };

    expect(pkg.dependencies?.prisma).toBeUndefined();
    expect(pkg.dependencies?.['@prisma/client']).toBeUndefined();
    expect(pkg.dependencies?.typeorm).toBeUndefined();
    expect(pkg.dependencies?.sequelize).toBeUndefined();
    expect(pkg.dependencies?.pg).toBeDefined();

    const repoFile = fs.readFileSync(
      path.join(
        REPO_ROOT,
        'apps',
        'api',
        'src',
        'modules',
        'records',
        'records.repository.ts',
      ),
      'utf8',
    );
    expect(repoFile).toContain('$1');
    expect(repoFile).not.toMatch(/VALUES\s*\(\s*\$\{/);
  });

  it('defines primary keys, unique/check/FK constraints, and indexes in SQL migrations', () => {
    const migDir = path.join(REPO_ROOT, 'database', 'migrations');
    const combinedSql = fs
      .readdirSync(migDir)
      .filter((f) => f.endsWith('.sql'))
      .map((f) => fs.readFileSync(path.join(migDir, f), 'utf8'))
      .join('\n');

    expect(combinedSql).toMatch(/PRIMARY KEY/i);
    expect(combinedSql).toMatch(/UNIQUE/i);
    expect(combinedSql).toMatch(/CHECK\s*\(/i);
    expect(combinedSql).toMatch(/REFERENCES\s+system_records\s*\(id\)/i);
    expect(combinedSql).toMatch(/CREATE INDEX/i);
  });
});
