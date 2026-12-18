import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { ERROR_CODES, HTTP_STATUS } from '@demandflow/shared';
import { getEnv } from '../config/env.js';
import { logger } from '../config/logger.js';
import { ApiError } from '../utils/ApiError.js';
import { sendError } from '../utils/apiResponse.js';

interface PgErrorShape {
  code?: string;
  constraint?: string;
  detail?: string;
}

function isPgError(err: unknown): err is Error & PgErrorShape {
  return (
    err instanceof Error &&
    typeof (err as PgErrorShape).code === 'string' &&
    /^[0-9A-Z]{5}$/.test((err as PgErrorShape).code ?? '')
  );
}

function mapPgErrorToApiError(err: Error & PgErrorShape): ApiError {
  switch (err.code) {
    case '23505':
      return new ApiError({
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODES.CONFLICT,
        message: 'A record with the provided unique identifier already exists.',
      });
    case '23503':
    case '23502':
    case '23514':
    case '22P02':
      return new ApiError({
        statusCode: HTTP_STATUS.BAD_REQUEST,
        code: ERROR_CODES.VALIDATION_ERROR,
        message: 'Database constraint or input format validation failed.',
      });
    case '57P01':
    case '53300':
    case '08006':
    case '08001':
      return new ApiError({
        statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
        code: ERROR_CODES.SERVICE_UNAVAILABLE,
        message: 'Database service is temporarily unavailable.',
      });
    default:
      return new ApiError({
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        code: ERROR_CODES.DATABASE_ERROR,
        message: 'Database operation failed.',
        isOperational: false,
      });
  }
}

export function notFoundHandler(req: Request, res: Response): void {
  sendError(
    res,
    HTTP_STATUS.NOT_FOUND,
    ERROR_CODES.NOT_FOUND,
    `Route not found: ${req.method} ${req.originalUrl}`,
  );
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const env = getEnv();
  const requestId =
    typeof res.locals.requestId === 'string' ? res.locals.requestId : 'unknown';

  const normalizedError = isPgError(err) ? mapPgErrorToApiError(err) : err;

  if (normalizedError instanceof ApiError) {
    if (!normalizedError.isOperational || normalizedError.statusCode >= 500) {
      logger.error(
        { err, requestId, path: req.originalUrl, code: normalizedError.code },
        normalizedError.message,
      );
    } else {
      logger.warn(
        { requestId, path: req.originalUrl, code: normalizedError.code },
        normalizedError.message,
      );
    }

    sendError(
      res,
      normalizedError.statusCode,
      normalizedError.code,
      normalizedError.message,
      normalizedError.details,
    );
    return;
  }

  if (normalizedError instanceof ZodError) {
    const details = normalizedError.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    sendError(
      res,
      HTTP_STATUS.BAD_REQUEST,
      ERROR_CODES.VALIDATION_ERROR,
      'Validation error.',
      details,
    );
    return;
  }

  logger.error({ err, requestId, path: req.originalUrl }, 'Unhandled application error');

  const safeMessage =
    env.NODE_ENV === 'production'
      ? 'An unexpected internal error occurred.'
      : err instanceof Error
        ? err.message
        : 'Unknown error';

  sendError(
    res,
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
    ERROR_CODES.INTERNAL_ERROR,
    safeMessage,
  );
}
