import type { NextFunction, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { ApiError } from '../utils/ApiError.js';
import { type AuthRequest, requireAuth } from './authBoundary.js';

describe('Authentication-Ready Middleware Boundary', () => {
  it('passes 401 UNAUTHORIZED ApiError to next() when req.auth is missing', () => {
    const req = {} as AuthRequest;
    const next = vi.fn() as NextFunction;

    requireAuth(req, {} as Response, next);

    expect(next).toHaveBeenCalledTimes(1);
    const err = (next as unknown as ReturnType<typeof vi.fn>).mock.calls[0]?.[0];
    expect(err).toBeInstanceOf(ApiError);
    expect((err as ApiError).statusCode).toBe(401);
    expect((err as ApiError).code).toBe('UNAUTHORIZED');
  });

  it('allows request through when req.auth is populated', () => {
    const req = {
      auth: { id: 'user-123', roles: ['admin'] },
    } as AuthRequest;
    const next = vi.fn() as NextFunction;

    requireAuth(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith();
  });
});
