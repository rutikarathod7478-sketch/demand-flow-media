import type { Request, Response } from 'express';
import {
  HTTP_STATUS,
  type CreateRecordInput,
  type ListRecordsQuery,
  type RecordIdParam,
} from '@demandflow/shared';
import { sendSuccess } from '../../utils/apiResponse.js';
import {
  archiveSystemRecord,
  createSystemRecord,
  getSystemRecordById,
  listSystemRecords,
} from './records.service.js';

export async function handleListRecords(req: Request, res: Response): Promise<void> {
  const filters = req.query as unknown as ListRecordsQuery;
  const result = await listSystemRecords(filters);
  sendSuccess(res, result, HTTP_STATUS.OK);
}

export async function handleGetRecordById(req: Request, res: Response): Promise<void> {
  const { id } = req.params as RecordIdParam;
  const record = await getSystemRecordById(id);
  sendSuccess(res, record, HTTP_STATUS.OK);
}

export async function handleCreateRecord(req: Request, res: Response): Promise<void> {
  const input = req.body as CreateRecordInput;
  const created = await createSystemRecord(input);
  sendSuccess(res, created, HTTP_STATUS.CREATED);
}

export async function handleArchiveRecord(req: Request, res: Response): Promise<void> {
  const { id } = req.params as RecordIdParam;
  const archived = await archiveSystemRecord(id);
  sendSuccess(res, archived, HTTP_STATUS.OK);
}
