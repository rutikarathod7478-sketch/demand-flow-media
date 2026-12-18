import type { Request, Response } from 'express';
import { HTTP_STATUS, type PingQuery } from '@demandflow/shared';
import { sendSuccess } from '../../utils/apiResponse.js';
import {
  getDatabasePing,
  getLivenessStatus,
  getReadinessStatus,
} from './health.service.js';

export function handleLiveness(_req: Request, res: Response): void {
  const payload = getLivenessStatus();
  sendSuccess(res, payload, HTTP_STATUS.OK);
}

export async function handleReadiness(_req: Request, res: Response): Promise<void> {
  const { ready, payload } = await getReadinessStatus();
  const statusCode = ready ? HTTP_STATUS.OK : HTTP_STATUS.SERVICE_UNAVAILABLE;
  sendSuccess(res, payload, statusCode);
}

export async function handlePing(req: Request, res: Response): Promise<void> {
  const { echo } = req.query as PingQuery;
  const result = await getDatabasePing(echo);
  sendSuccess(res, result, HTTP_STATUS.OK);
}
