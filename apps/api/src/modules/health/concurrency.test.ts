import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

vi.mock('../../database/pool.js', () => ({
  verifyDatabaseConnection: vi.fn(async () => ({
    serverTime: '2026-01-01T00:00:00.000Z',
    latencyMs: 0.8,
  })),
  query: vi.fn(async () => ({ rows: [] })),
  getPoolMetrics: vi.fn(() => ({
    totalCount: 4,
    idleCount: 4,
    waitingCount: 0,
    maxConnections: 10,
    totalQueries: 25,
    failedQueries: 0,
    lastQueryLatencyMs: 0.8,
  })),
  closePool: vi.fn(async () => undefined),
}));

import { createApp } from '../../app.js';

describe('API Concurrent Requests & CORS Security', () => {
  it('handles 25 concurrent requests with unique X-Request-Id headers and zero cross-talk', async () => {
    const app = createApp();

    const responses = await Promise.all(
      Array.from({ length: 25 }).map((_, idx) =>
        request(app)
          .get('/api/v1/health/ready')
          .set('X-Request-Id', `concurrent-req-${idx + 100}`),
      ),
    );

    const requestIds = new Set<string>();
    for (let i = 0; i < responses.length; i += 1) {
      const res = responses[i]!;
      expect(res.status).toBe(200);
      expect(res.body.meta.requestId).toBe(`concurrent-req-${i + 100}`);
      requestIds.add(res.body.meta.requestId);
    }

    expect(requestIds.size).toBe(25);
  });

  it('does not emit Access-Control-Allow-Origin for untrusted origins', async () => {
    const app = createApp();
    const res = await request(app)
      .get('/api/v1/health/live')
      .set('Origin', 'https://untrusted.example.com');

    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });
});
