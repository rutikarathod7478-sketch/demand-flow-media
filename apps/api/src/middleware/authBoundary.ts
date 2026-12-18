import type { NextFunction, Request, Response } from 'express';
import { ERROR_CODES, HTTP_STATUS } from '@demandflow/shared';
import { ApiError } from '../utils/ApiError.js';

export interface AuthenticatedPrincipal {
  id: string;
  roles: string[];
}

export interface AuthRequest extends Request {
  auth?: AuthenticatedPrincipal;
}

/**
 * Authentication-ready guard boundary for future protected routes.
 * Token verification strategy (JWT / session store) plugs into upstream
 * middleware that populates `req.auth`.
 */
export function requireAuth(req: AuthRequest, _res: Response, next: NextFunction): void {
  if (!req.auth) {
    next(
      new ApiError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        code: ERROR_CODES.UNAUTHORIZED,
        message: 'Authentication required.',
      }),
    );
    return;
  }

  next();
}
