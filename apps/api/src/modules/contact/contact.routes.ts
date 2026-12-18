import { Router } from 'express';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { handleSubmitContactEnquiry } from './contact.controller.js';
import { createContactEnquiryValidation } from './contact.validator.js';

export const contactRouter = Router();

contactRouter.post(
  '/enquiries',
  validateRequest(createContactEnquiryValidation),
  asyncHandler(handleSubmitContactEnquiry),
);
