import {
  ERROR_CODES,
  HTTP_STATUS,
  type CreateRecordInput,
  type ListRecordsQuery,
  type PaginatedRecordsDto,
  type SystemRecordDto,
} from '@demandflow/shared';
import { ApiError } from '../../utils/ApiError.js';
import {
  archiveRecordWithAuditEvent,
  createRecordWithAuditEvent,
  findRecordById,
  findRecordBySlug,
  findRecords,
} from './records.repository.js';
import { mapRecordRowToDto } from './records.types.js';

export async function listSystemRecords(
  filters: ListRecordsQuery,
): Promise<PaginatedRecordsDto> {
  const { rows, total } = await findRecords(filters);
  return {
    items: rows.map(mapRecordRowToDto),
    total,
    limit: filters.limit,
    offset: filters.offset,
  };
}

export async function getSystemRecordById(id: string): Promise<SystemRecordDto> {
  const row = await findRecordById(id);
  if (!row) {
    throw new ApiError({
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODES.NOT_FOUND,
      message: `System record "${id}" was not found.`,
    });
  }
  return mapRecordRowToDto(row);
}

export async function createSystemRecord(
  input: CreateRecordInput,
): Promise<SystemRecordDto> {
  const existing = await findRecordBySlug(input.slug);
  if (existing) {
    throw new ApiError({
      statusCode: HTTP_STATUS.CONFLICT,
      code: ERROR_CODES.CONFLICT,
      message: `A record with slug "${input.slug}" already exists.`,
    });
  }

  const created = await createRecordWithAuditEvent(input);
  return mapRecordRowToDto(created);
}

export async function archiveSystemRecord(id: string): Promise<SystemRecordDto> {
  const existing = await findRecordById(id);
  if (!existing) {
    throw new ApiError({
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODES.NOT_FOUND,
      message: `System record "${id}" was not found.`,
    });
  }

  if (existing.status === 'archived') {
    throw new ApiError({
      statusCode: HTTP_STATUS.CONFLICT,
      code: ERROR_CODES.CONFLICT,
      message: `System record "${id}" is already archived.`,
    });
  }

  const archived = await archiveRecordWithAuditEvent(id);
  if (!archived) {
    throw new ApiError({
      statusCode: HTTP_STATUS.CONFLICT,
      code: ERROR_CODES.CONFLICT,
      message: `System record "${id}" could not be archived.`,
    });
  }

  return mapRecordRowToDto(archived);
}
