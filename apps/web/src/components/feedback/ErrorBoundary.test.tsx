// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';

function ThrowingComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Simulated render failure');
  }
  return <p>Recovered content</p>;
}

describe('ErrorBoundary', () => {
  afterEach(() => {
    cleanup();
  });

  it('catches rendering errors and supports reset', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const { rerender } = render(
      <ErrorBoundary fallbackTitle="Boundary Caught">
        <ThrowingComponent shouldThrow />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert').textContent).toContain('Boundary Caught');
    expect(screen.getByRole('alert').textContent).toContain('Simulated render failure');

    rerender(
      <ErrorBoundary fallbackTitle="Boundary Caught">
        <ThrowingComponent shouldThrow={false} />
      </ErrorBoundary>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(screen.getByText('Recovered content')).toBeTruthy();

    consoleSpy.mockRestore();
  });
});
