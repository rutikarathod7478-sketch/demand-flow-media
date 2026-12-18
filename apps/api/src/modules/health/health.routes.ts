import { Router } from 'express';
import { pingQuerySchema } from '@demandflow/shared';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { handleLiveness, handlePing, handleReadiness } from './health.controller.js';

export const healthRouter = Router();

healthRouter.get('/live', handleLiveness);
healthRouter.get('/ready', asyncHandler(handleReadiness));
healthRouter.get(
  '/ping',
  validateRequest({ query: pingQuerySchema }),
  asyncHandler(handlePing),
);
