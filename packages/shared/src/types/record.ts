export type RecordStatus = 'active' | 'archived';

export interface SystemRecordDto {
  id: string;
  slug: string;
  title: string;
  payload: Record<string, unknown>;
  status: RecordStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SystemRecordEventDto {
  id: string;
  recordId: string;
  eventType: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface PaginatedRecordsDto {
  items: SystemRecordDto[];
  total: number;
  limit: number;
  offset: number;
}
