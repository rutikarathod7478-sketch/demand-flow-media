'use client';

import { Container } from '@/components/layout/Container';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <Container>
        <div role="alert" style={{ paddingBlock: '2rem' }}>
          <h2>Application Error</h2>
          <p>{error.message || 'An unexpected error occurred.'}</p>
          <button type="button" onClick={() => reset()}>
            Try again
          </button>
        </div>
      </Container>
    </main>
  );
}
