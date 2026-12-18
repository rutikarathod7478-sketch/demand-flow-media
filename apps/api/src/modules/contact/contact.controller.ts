import type { Request, Response } from 'express';
import { HTTP_STATUS, type CreateContactEnquiryInput } from '@demandflow/shared';
import { sendSuccess } from '../../utils/apiResponse.js';
import { submitContactEnquiry } from './contact.service.js';

export async function handleSubmitContactEnquiry(
  req: Request,
  res: Response,
): Promise<void> {
  const input = req.body as CreateContactEnquiryInput;
  const receipt = await submitContactEnquiry(input);
  sendSuccess(res, receipt, HTTP_STATUS.CREATED);
}
