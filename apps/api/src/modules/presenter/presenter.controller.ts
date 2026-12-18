import type { Request, Response } from 'express';
import { HTTP_STATUS, type PresenterChatRequest } from '@demandflow/shared';
import { sendSuccess } from '../../utils/apiResponse.js';
import { generatePresenterReply } from './presenter.service.js';

export async function handlePresenterChat(req: Request, res: Response): Promise<void> {
  const input = req.body as PresenterChatRequest;
  const result = await generatePresenterReply(input);
  sendSuccess(res, result, HTTP_STATUS.OK);
}
