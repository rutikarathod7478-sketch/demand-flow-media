import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

const { mockQuery } = vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
  return {
    mockQuery: vi.fn(),
  };
});

vi.mock('../../database/pool.js', () => ({
  query: mockQuery,
  withTransaction: vi.fn(),
  verifyDatabaseConnection: vi.fn(async () => ({
    serverTime: '2026-01-01T00:00:00.000Z',
    latencyMs: 1.5,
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

describe('Contact Enquiries API (/api/v1/contact)', () => {
  it('validates and persists a B2B enquiry with reference code', async () => {
    mockQuery.mockResolvedValueOnce({
      rows: [
        {
          id: 'enq-uuid-001',
          reference_code: 'DF-ENQ-20261209-123ABC',
          full_name: 'Rohan Sharma',
          company_name: 'Enterprise Cloud Systems',
          service_interested_in: 'Buying Group Marketing + Programmatic ABM',
          created_at: new Date('2026-12-09T14:00:00.000Z'),
        },
      ],
    });

    const app = createApp();
    const res = await request(app).post('/api/v1/contact/enquiries').send({
      fullName: 'Rohan Sharma',
      businessEmail: 'rohan@enterprisecloud.example',
      companyName: 'Enterprise Cloud Systems',
      phone: '+1 (555) 234-5678',
      jobTitle: 'VP of Marketing',
      industry: 'B2B SaaS',
      serviceInterestedIn: 'Buying Group Marketing + Programmatic ABM',
      estimatedRequirement: 'Q1 ABM campaign for 200 enterprise target accounts',
      message:
        'Looking to launch multi-channel ABM and demand generation across North America.',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.referenceCode).toBe('DF-ENQ-20261209-123ABC');
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid email/service option with 400 VALIDATION_ERROR', async () => {
    const app = createApp();
    const res = await request(app).post('/api/v1/contact/enquiries').send({
      fullName: 'Rohan',
      businessEmail: 'not-an-email',
      companyName: 'Acme Corp',
      phone: '123',
      jobTitle: 'Director',
      industry: 'Tech',
      serviceInterestedIn: 'Invalid Service',
      message: 'Short',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('propagates DB failure instead of returning false success', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB unavailable'));

    const app = createApp();
    const res = await request(app).post('/api/v1/contact/enquiries').send({
      fullName: 'Rohan Sharma',
      businessEmail: 'rohan@enterprisecloud.example',
      companyName: 'Enterprise Cloud Systems',
      phone: '+1 (555) 234-5678',
      jobTitle: 'VP of Marketing',
      industry: 'B2B SaaS',
      serviceInterestedIn: 'Full-Funnel Signal Programs',
      message:
        'Interested in scaling B2B demand generation pipeline across target markets.',
    });

    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
  });
});
