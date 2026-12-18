import type { Request, Response } from 'express';
import { HTTP_STATUS, type CreateCareerApplicationInput } from '@demandflow/shared';
import { sendSuccess } from '../../utils/apiResponse.js';
import { submitCareerApplication } from './careers.service.js';

export async function handleSubmitCareerApplication(
  req: Request,
  res: Response,
): Promise<void> {
  const input = req.body as CreateCareerApplicationInput;
  const receipt = await submitCareerApplication(input);
  sendSuccess(res, receipt, HTTP_STATUS.CREATED);
}
