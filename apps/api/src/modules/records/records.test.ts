import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

const mockClientQuery = vi.fn();
const mockQuery = vi.fn();

vi.mock('../../database/pool.js', () => ({
  query: (...args: unknown[]) => mockQuery(...args),
  withTransaction: async (
    fn: (client: { query: typeof mockClientQuery }) => Promise<unknown>,
  ) => fn({ query: mockClientQuery }),
  verifyDatabaseConnection: vi.fn(async () => ({
    serverTime: '2026-01-01T00:00:00.000Z',
    latencyMs: 1.1,
  })),
  getPoolMetrics: vi.fn(() => ({
    totalCount: 2,
    idleCount: 2,
    waitingCount: 0,
    maxConnections: 10,
    totalQueries: 5,
    failedQueries: 0,
    lastQueryLatencyMs: 1.1,
  })),
  closePool: vi.fn(async () => undefined),
}));

import { createApp } from '../../app.js';

const SAMPLE_UUID = '11111111-1111-4111-8111-111111111111';

describe('Records Example Module (Controller -> Service -> Repository)', () => {
  beforeEach(() => {
    mockQuery.mockReset();
    mockClientQuery.mockReset();
  });

  it('creates a record and audit event inside a transaction via POST /api/v1/records', async () => {
    // 1. findRecordBySlug -> none
    mockQuery.mockResolvedValueOnce({ rows: [] });

    // 2. transaction INSERT system_records + INSERT system_record_events
    mockClientQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: SAMPLE_UUID,
            slug: 'launch-check',
            title: 'Launch Check',
            payload: { stage: 'foundation' },
            status: 'active',
            created_at: '2026-01-01T00:00:00.000Z',
            updated_at: '2026-01-01T00:00:00.000Z',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] });

    const app = createApp();
    const res = await request(app)
      .post('/api/v1/records')
      .send({
        slug: 'launch-check',
        title: 'Launch Check',
        payload: { stage: 'foundation' },
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(SAMPLE_UUID);
    expect(res.body.data.slug).toBe('launch-check');
    expect(mockQuery).toHaveBeenCalledWith(expect.stringContaining('WHERE slug = $1'), [
      'launch-check',
    ]);
    expect(mockClientQuery).toHaveBeenCalledTimes(2);
    expect(mockClientQuery.mock.calls[1]?.[0]).toContain(
      'INSERT INTO system_record_events',
    );
  });

  it('rejects invalid payloads and invalid UUID params with 400 VALIDATION_ERROR', async () => {
    const app = createApp();

    const badBody = await request(app)
      .post('/api/v1/records')
      .send({ slug: 'INVALID SLUG!', title: '' });
    expect(badBody.status).toBe(400);
    expect(badBody.body.error.code).toBe('VALIDATION_ERROR');

    const badId = await request(app).get('/api/v1/records/not-a-uuid');
    expect(badId.status).toBe(400);
    expect(badId.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('lists records with parameterized pagination via GET /api/v1/records', async () => {
    mockQuery
      .mockResolvedValueOnce({ rows: [{ total_count: '1' }] })
      .mockResolvedValueOnce({
        rows: [
          {
            id: SAMPLE_UUID,
            slug: 'launch-check',
            title: 'Launch Check',
            payload: {},
            status: 'active',
            created_at: '2026-01-01T00:00:00.000Z',
            updated_at: '2026-01-01T00:00:00.000Z',
          },
        ],
      });

    const app = createApp();
    const res = await request(app).get('/api/v1/records?status=active&limit=10&offset=0');

    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(1);
    expect(res.body.data.items).toHaveLength(1);
    expect(mockQuery).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('WHERE status = $1'),
      ['active', 10, 0],
    );
  });

  it('returns 404 when fetching non-existent record and archives active records', async () => {
    mockQuery.mockResolvedValueOnce({ rows: [] });

    const app = createApp();
    const missing = await request(app).get(`/api/v1/records/${SAMPLE_UUID}`);
    expect(missing.status).toBe(404);
    expect(missing.body.error.code).toBe('NOT_FOUND');

    // Archive flow
    mockQuery.mockResolvedValueOnce({
      rows: [
        {
          id: SAMPLE_UUID,
          slug: 'launch-check',
          title: 'Launch Check',
          payload: {},
          status: 'active',
          created_at: '2026-01-01T00:00:00.000Z',
          updated_at: '2026-01-01T00:00:00.000Z',
        },
      ],
    });
    mockClientQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: SAMPLE_UUID,
            slug: 'launch-check',
            title: 'Launch Check',
            payload: {},
            status: 'archived',
            created_at: '2026-01-01T00:00:00.000Z',
            updated_at: '2026-01-01T00:05:00.000Z',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] });

    const archived = await request(app).patch(`/api/v1/records/${SAMPLE_UUID}/archive`);
    expect(archived.status).toBe(200);
    expect(archived.body.data.status).toBe('archived');
  });
});
