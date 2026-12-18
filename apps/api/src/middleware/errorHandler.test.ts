import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

import { errorHandler } from './errorHandler.js';

function createMockRes() {
  const json = vi.fn();
  const status = vi.fn(() => ({ json }));
  return {
    res: {
      locals: { requestId: 'req-test-1' },
      status,
      json,
    } as unknown as Response,
    status,
    json,
  };
}

describe('Centralized Error Handler & PostgreSQL Error Mapping', () => {
  it('maps PostgreSQL unique violation 23505 to 409 CONFLICT', () => {
    const pgErr = Object.assign(new Error('duplicate key value'), { code: '23505' });
    const { res, status, json } = createMockRes();

    errorHandler(
      pgErr,
      { originalUrl: '/api/v1/records' } as Request,
      res,
      vi.fn() as NextFunction,
    );

    expect(status).toHaveBeenCalledWith(409);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.objectContaining({ code: 'CONFLICT' }),
      }),
    );
  });

  it('maps PostgreSQL syntax/UUID error 22P02 to 400 VALIDATION_ERROR', () => {
    const pgErr = Object.assign(new Error('invalid input syntax for type uuid'), {
      code: '22P02',
    });
    const { res, status, json } = createMockRes();

    errorHandler(
      pgErr,
      { originalUrl: '/api/v1/records/abc' } as Request,
      res,
      vi.fn() as NextFunction,
    );

    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.objectContaining({ code: 'VALIDATION_ERROR' }),
      }),
    );
  });

  it('maps PostgreSQL unavailable code 57P01 to 503 SERVICE_UNAVAILABLE', () => {
    const pgErr = Object.assign(new Error('terminating connection'), { code: '57P01' });
    const { res, status } = createMockRes();

    errorHandler(
      pgErr,
      { originalUrl: '/api/v1/records' } as Request,
      res,
      vi.fn() as NextFunction,
    );

    expect(status).toHaveBeenCalledWith(503);
  });

  it('sanitizes unexpected errors without leaking internal strings in production', async () => {
    const prevEnv = process.env.NODE_ENV;
    vi.resetModules();
    process.env.NODE_ENV = 'production';
    process.env.DATABASE_URL =
      'postgresql://demandflow_app:secret@localhost:5432/demandflow';

    const { errorHandler: prodErrorHandler } = await import('./errorHandler.js');
    const { res, status, json } = createMockRes();

    prodErrorHandler(
      new Error('postgresql://demandflow_app:secret@localhost:5432/demandflow'),
      { originalUrl: '/api/v1/records' } as Request,
      res,
      vi.fn() as NextFunction,
    );

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        error: expect.objectContaining({
          code: 'INTERNAL_ERROR',
          message: 'An unexpected internal error occurred.',
        }),
      }),
    );

    process.env.NODE_ENV = prevEnv;
  });
});
