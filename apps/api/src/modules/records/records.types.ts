import type { RecordStatus, SystemRecordDto } from '@demandflow/shared';

export interface SystemRecordRow {
  id: string;
  slug: string;
  title: string;
  payload: Record<string, unknown>;
  status: RecordStatus;
  created_at: Date | string;
  updated_at: Date | string;
}

export function mapRecordRowToDto(row: SystemRecordRow): SystemRecordDto {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    payload: row.payload,
    status: row.status,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}
