import { Router } from 'express';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import {
  handleArchiveRecord,
  handleCreateRecord,
  handleGetRecordById,
  handleListRecords,
} from './records.controller.js';
import {
  createRecordValidation,
  getRecordByIdValidation,
  listRecordsValidation,
} from './records.validator.js';

export const recordsRouter = Router();

recordsRouter.get(
  '/',
  validateRequest(listRecordsValidation),
  asyncHandler(handleListRecords),
);
recordsRouter.get(
  '/:id',
  validateRequest(getRecordByIdValidation),
  asyncHandler(handleGetRecordById),
);
recordsRouter.post(
  '/',
  validateRequest(createRecordValidation),
  asyncHandler(handleCreateRecord),
);
recordsRouter.patch(
  '/:id/archive',
  validateRequest(getRecordByIdValidation),
  asyncHandler(handleArchiveRecord),
);
