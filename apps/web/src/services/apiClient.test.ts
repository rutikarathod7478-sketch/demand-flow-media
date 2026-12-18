import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiClientError, createApiClient } from './apiClient';

describe('createApiClient', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('unwraps standard ApiSuccessResponse payloads', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          data: { ok: true },
          meta: { requestId: 'req-1', timestamp: '2026-01-01T00:00:00Z', version: 'v1' },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const client = createApiClient({ baseUrl: 'http://localhost:4000/api/v1' });
    const data = await client.get<{ ok: boolean }>('/health/live');
    expect(data).toEqual({ ok: true });
  });

  it('throws ApiClientError for ApiErrorResponse payloads', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid query' },
          meta: { requestId: 'req-2', timestamp: '2026-01-01T00:00:00Z', version: 'v1' },
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const client = createApiClient({ baseUrl: 'http://localhost:4000/api/v1' });
    await expect(client.get('/health/ping')).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Invalid query',
    });
  });

  it('maps aborted requests to REQUEST_TIMEOUT ApiClientError', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(
      new DOMException('Aborted', 'AbortError'),
    );

    const client = createApiClient({ baseUrl: 'http://localhost:4000/api/v1' });
    await expect(client.get('/health/live')).rejects.toBeInstanceOf(ApiClientError);
  });
});
