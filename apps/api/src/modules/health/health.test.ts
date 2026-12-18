import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

vi.mock('../../database/pool.js', () => ({
  verifyDatabaseConnection: vi.fn(async () => ({
    serverTime: '2026-01-01T00:00:00.000Z',
    latencyMs: 1.25,
  })),
  query: vi.fn(async (_text: string, params: readonly unknown[] = []) => ({
    rows: [
      {
        echo_value: params[0] ?? null,
        server_time: new Date('2026-01-01T00:00:00.000Z'),
        has_app_metadata: true,
      },
    ],
  })),
  getPoolMetrics: vi.fn(() => ({
    totalCount: 2,
    idleCount: 2,
    waitingCount: 0,
    maxConnections: 10,
    totalQueries: 1,
    failedQueries: 0,
    lastQueryLatencyMs: 1.25,
  })),
  closePool: vi.fn(async () => undefined),
}));

import { createApp } from '../../app.js';
import { loadEnv } from '../../config/env.js';

describe('API Config & Health Endpoints (Unit)', () => {
  it('validates environment variables and rejects invalid pool bounds', () => {
    expect(() =>
      loadEnv({
        NODE_ENV: 'test',
        DATABASE_URL: 'postgresql://demandflow_app:test@localhost:5432/demandflow',
        DB_POOL_MIN: '20',
        DB_POOL_MAX: '5',
      }),
    ).toThrow(/DB_POOL_MIN cannot exceed DB_POOL_MAX/);
  });

  it('returns 200 on GET /api/v1/health/live', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/health/live');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.service).toBe('demandflow-api');
    expect(res.headers['x-request-id']).toBeDefined();
  });

  it('returns 200 on GET /api/v1/health/ready when database probe succeeds', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/health/ready');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.checks.database.status).toBe('ok');
  });

  it('validates query params on GET /api/v1/health/ping', async () => {
    const app = createApp();

    const invalid = await request(app).get('/api/v1/health/ping?echo=');
    expect(invalid.status).toBe(400);
    expect(invalid.body.success).toBe(false);
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR');

    const valid = await request(app).get('/api/v1/health/ping?echo=hello');
    expect(valid.status).toBe(200);
    expect(valid.body.success).toBe(true);
    expect(valid.body.data.database.echo).toBe('hello');
  });
});
