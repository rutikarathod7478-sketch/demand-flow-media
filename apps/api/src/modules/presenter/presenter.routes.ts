import { Router } from 'express';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { handlePresenterChat } from './presenter.controller.js';
import { presenterChatValidation } from './presenter.validator.js';

export const presenterRouter = Router();

presenterRouter.post(
  '/chat',
  validateRequest(presenterChatValidation),
  asyncHandler(handlePresenterChat),
);
