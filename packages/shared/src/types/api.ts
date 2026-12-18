import type { ErrorCode } from '../constants/http.js';

export interface ApiMeta {
  requestId: string;
  timestamp: string;
  version: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: ApiErrorDetail[];
  };
  meta: ApiMeta;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type ServiceStatus = 'ok' | 'degraded' | 'down';

export interface LivenessPayload {
  status: 'ok';
  service: string;
  version: string;
  environment: string;
  deployColor: string;
  uptimeSeconds: number;
}

export interface PoolTelemetryPayload {
  totalCount: number;
  idleCount: number;
  waitingCount: number;
  maxConnections: number;
  totalQueries: number;
  failedQueries: number;
  lastQueryLatencyMs: number | null;
}

export interface DatabaseCheckPayload {
  status: ServiceStatus;
  latencyMs: number;
  serverTime?: string;
  error?: string;
  pool?: PoolTelemetryPayload;
}

export interface ReadinessPayload {
  status: ServiceStatus;
  service: string;
  version: string;
  environment: string;
  deployColor: string;
  checks: {
    database: DatabaseCheckPayload;
  };
}
