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

describe('Careers Application API (/api/v1/careers)', () => {
  it('validates and persists a candidate application with PDF resume', async () => {
    mockQuery.mockResolvedValueOnce({
      rows: [
        {
          id: 'app-uuid-001',
          reference_code: 'DF-APP-20261209-ABCDEF',
          full_name: 'Aarav Mehta',
          position: 'B2B Demand Generation Strategist',
          department: 'Digital Marketing',
          resume_file_name: 'aarav-mehta-cv.pdf',
          created_at: new Date('2026-12-09T12:00:00.000Z'),
        },
      ],
    });

    const app = createApp();
    const res = await request(app)
      .post('/api/v1/careers/applications')
      .send({
        fullName: 'Aarav Mehta',
        email: 'aarav@example.com',
        phone: '+91 9876543210',
        position: 'B2B Demand Generation Strategist',
        department: 'Digital Marketing',
        totalExperience: '4 years',
        currentLocation: 'Remote',
        linkedinUrl: 'https://www.linkedin.com/in/example',
        message: 'Experienced in ABM, demand generation, and B2B lifecycle campaigns.',
        privacyConsent: true,
        resume: {
          fileName: 'aarav-mehta-cv.pdf',
          mimeType: 'application/pdf',
          sizeBytes: 1024,
          contentBase64: Buffer.from('Sample PDF bytes').toString('base64'),
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.referenceCode).toBe('DF-APP-20261209-ABCDEF');
    expect(res.body.data.resumeFileName).toBe('aarav-mehta-cv.pdf');
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it('rejects missing privacy consent or unsupported resume file extensions with 400', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/v1/careers/applications')
      .send({
        fullName: 'Aarav Mehta',
        email: 'aarav@example.com',
        phone: '+91 9876543210',
        position: 'Full-Stack TypeScript Engineer',
        department: 'Software Development',
        totalExperience: '3 years',
        currentLocation: 'Hybrid',
        message: 'Interested in building full-stack Next.js and Node.js systems.',
        privacyConsent: false,
        resume: {
          fileName: 'resume.exe',
          mimeType: 'application/pdf',
          sizeBytes: 1200,
          contentBase64: Buffer.from('Invalid').toString('base64'),
        },
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns error response when database insert fails instead of false success', async () => {
    mockQuery.mockRejectedValueOnce(new Error('Database connection refused'));

    const app = createApp();
    const res = await request(app)
      .post('/api/v1/careers/applications')
      .send({
        fullName: 'Priya Nair',
        email: 'priya@example.com',
        phone: '+91 9811122233',
        position: 'Enterprise B2B Account Executive',
        department: 'Sales & Business Development',
        totalExperience: '5 years',
        currentLocation: 'On-Site',
        message: 'Led enterprise B2B SaaS outbound & ABM partnerships.',
        privacyConsent: true,
        resume: {
          fileName: 'priya-cv.docx',
          mimeType:
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          sizeBytes: 2048,
          contentBase64: Buffer.from('DOCX payload').toString('base64'),
        },
      });

    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
  });
});
