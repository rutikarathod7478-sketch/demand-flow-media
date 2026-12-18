import type { ApiErrorDetail, ApiResponse, ReadinessPayload } from '@demandflow/shared';
import { getClientEnv } from '@/lib/env';

export interface PingResultPayload {
  service: string;
  deployColor: string;
  database: {
    echo: string | null;
    serverTime: string;
    foundationTablePresent: boolean;
  };
}

export interface ApiClientConfig {
  baseUrl?: string;
  timeoutMs?: number;
  defaultHeaders?: Record<string, string>;
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  timeoutMs?: number;
  body?: unknown;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: ApiErrorDetail[];

  constructor(message: string, status: number, code: string, details?: ApiErrorDetail[]) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function buildApiBaseUrl(): string {
  if (typeof window === 'undefined') {
    const internalBase = process.env.API_INTERNAL_URL || 'http://localhost:4000';
    return `${internalBase.replace(/\/$/, '')}/api/v1`;
  }
  return getClientEnv().NEXT_PUBLIC_API_BASE_PATH;
}

export function createApiClient(config: ApiClientConfig = {}) {
  const defaultTimeoutMs = config.timeoutMs ?? 10_000;

  async function request<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    const baseUrl = (config.baseUrl ?? buildApiBaseUrl()).replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${baseUrl}${normalizedPath}`;
    const timeoutMs = options.timeoutMs ?? defaultTimeoutMs;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const { body, headers, timeoutMs: _ignored, ...restInit } = options;
      const response = await fetch(url, {
        ...restInit,
        signal: options.signal ?? controller.signal,
        cache: options.cache ?? 'no-store',
        headers: {
          'Content-Type': 'application/json',
          ...(config.defaultHeaders ?? {}),
          ...(headers ?? {}),
        },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      });

      const payload = (await response.json()) as ApiResponse<T>;

      if (!response.ok || !payload.success) {
        const code = payload.success ? 'HTTP_ERROR' : payload.error.code;
        const message = payload.success
          ? `Request failed with status ${response.status}`
          : payload.error.message;
        const details = payload.success ? undefined : payload.error.details;
        throw new ApiClientError(message, response.status, code, details);
      }

      return payload.data;
    } catch (error) {
      if (error instanceof ApiClientError) {
        throw error;
      }
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new ApiClientError('API request timed out.', 408, 'REQUEST_TIMEOUT');
      }
      throw new ApiClientError(
        error instanceof Error ? error.message : 'Network error',
        0,
        'NETWORK_ERROR',
      );
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    request,
    get: <T>(path: string, options?: ApiRequestOptions) =>
      request<T>(path, { ...options, method: 'GET' }),
    post: <TResponse, TBody = unknown>(
      path: string,
      body: TBody,
      options?: ApiRequestOptions,
    ) => request<TResponse>(path, { ...options, method: 'POST', body }),
  };
}

export const defaultApiClient = createApiClient();

export async function fetchApiReadiness(): Promise<ReadinessPayload> {
  return defaultApiClient.get<ReadinessPayload>('/health/ready');
}

export async function fetchApiPing(echo?: string): Promise<PingResultPayload> {
  const query = echo ? `?echo=${encodeURIComponent(echo)}` : '';
  return defaultApiClient.get<PingResultPayload>(`/health/ping${query}`);
}
