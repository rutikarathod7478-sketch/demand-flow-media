import { Router } from 'express';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { handleSubmitCareerApplication } from './careers.controller.js';
import { createCareerApplicationValidation } from './careers.validator.js';

export const careersRouter = Router();

careersRouter.post(
  '/applications',
  validateRequest(createCareerApplicationValidation),
  asyncHandler(handleSubmitCareerApplication),
);
