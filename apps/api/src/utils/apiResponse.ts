import type { Response } from 'express';
import {
  API_VERSION,
  HTTP_STATUS,
  type ApiErrorDetail,
  type ApiErrorResponse,
  type ApiSuccessResponse,
  type ErrorCode,
} from '@demandflow/shared';

function buildMeta(res: Response) {
  const requestId =
    typeof res.locals.requestId === 'string' ? res.locals.requestId : 'unknown';

  return {
    requestId,
    timestamp: new Date().toISOString(),
    version: API_VERSION,
  };
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  statusCode: number = HTTP_STATUS.OK,
): Response<ApiSuccessResponse<T>> {
  return res.status(statusCode).json({
    success: true,
    data,
    meta: buildMeta(res),
  });
}

export function sendError(
  res: Response,
  statusCode: number,
  code: ErrorCode,
  message: string,
  details?: ApiErrorDetail[],
): Response<ApiErrorResponse> {
  return res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
      ...(details && details.length > 0 ? { details } : {}),
    },
    meta: buildMeta(res),
  });
}
