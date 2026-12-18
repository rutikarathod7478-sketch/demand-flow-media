'use client';

import { useCallback, useState } from 'react';

export interface AsyncState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

export function useAsyncAction<T, TArgs extends unknown[] = []>(
  action: (...args: TArgs) => Promise<T>,
) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    isLoading: false,
  });

  const execute = useCallback(
    async (...args: TArgs) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const result = await action(...args);
        setState({ data: result, error: null, isLoading: false });
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unexpected request error';
        setState((prev) => ({ ...prev, error: message, isLoading: false }));
        return null;
      }
    },
    [action],
  );

  return { ...state, execute };
}
