import type { PresenterChatRequest, PresenterChatResponse } from '@demandflow/shared';
import { defaultApiClient } from '@/services/apiClient';

export async function sendPresenterChatMessage(
  request: PresenterChatRequest,
  signal?: AbortSignal,
): Promise<PresenterChatResponse> {
  return defaultApiClient.post<PresenterChatResponse, PresenterChatRequest>(
    '/presenter/chat',
    request,
    { signal, timeoutMs: 12_000 },
  );
}
