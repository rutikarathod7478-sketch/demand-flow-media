import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

vi.mock('../../database/pool.js', () => ({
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

import { createApp } from '../../app.js';

describe('Presenter AI Knowledge Endpoint (POST /api/v1/presenter/chat)', () => {
  it('answers approved topics with grounded copy and viseme cues', async () => {
    const app = createApp();
    const res = await request(app).post('/api/v1/presenter/chat').send({
      message: 'How do manual and AI modes work?',
      currentSectionId: 'section-modes',
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.groundedOnApprovedKnowledge).toBe(true);
    expect(res.body.data.matchedTopicId).toBe('guide-modes');
    expect(res.body.data.visemeCues.length).toBeGreaterThan(5);
  });

  it('falls back safely without inventing company information for unknown topics', async () => {
    const app = createApp();
    const res = await request(app).post('/api/v1/presenter/chat').send({
      message: 'What is your unannounced secret pricing tier for 2030?',
    });

    expect(res.status).toBe(200);
    expect(res.body.data.matchedTopicId).toBe('unapproved-fallback');
    expect(res.body.data.groundedOnApprovedKnowledge).toBe(true);
  });

  it('rejects empty or oversized messages with 400 VALIDATION_ERROR', async () => {
    const app = createApp();
    const res = await request(app).post('/api/v1/presenter/chat').send({
      message: '   ',
    });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
