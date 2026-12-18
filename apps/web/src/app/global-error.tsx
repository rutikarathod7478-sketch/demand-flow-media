'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
          <h1>Critical Application Error</h1>
          <p>{error.message || 'A fatal rendering error occurred.'}</p>
          <button type="button" onClick={() => reset()}>
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}
