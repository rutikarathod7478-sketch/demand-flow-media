import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { createApp } from '../../apps/api/src/app.js';
import { closePool } from '../../apps/api/src/database/pool.js';

describe('API + PostgreSQL Integration', () => {
  afterAll(async () => {
    await closePool();
  });

  it('connects to PostgreSQL via readiness endpoint', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/health/ready');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.checks.database.status).toBe('ok');
  });

  it('executes parameterized SQL query via /api/v1/health/ping', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/health/ping?echo=pg-integration');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.database.echo).toBe('pg-integration');
    expect(res.body.data.database.foundationTablePresent).toBe(true);
  });
});
