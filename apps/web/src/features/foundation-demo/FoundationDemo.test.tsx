// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FoundationDemo } from './FoundationDemo';

function mockReducedMotion(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? matches : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('FoundationDemo Isolation & Accessibility', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('keeps sibling animation states independent', () => {
    mockReducedMotion(false);
    render(<FoundationDemo />);

    expect(screen.getByTestId('replay-count-a').textContent).toBe('0');
    expect(screen.getByTestId('replay-count-b').textContent).toBe('0');

    const siblingB = screen.getByTestId('animated-sibling-b');
    const siblingBStyleBefore = siblingB.getAttribute('style');

    fireEvent.click(screen.getByRole('button', { name: 'Replay Sibling A' }));

    expect(screen.getByTestId('replay-count-a').textContent).toBe('1');
    expect(screen.getByTestId('replay-count-b').textContent).toBe('0');
    expect(screen.getByTestId('animated-sibling-b').getAttribute('style')).toBe(
      siblingBStyleBefore,
    );
  });

  it('disables motion classes and switches duration to instant under reduced motion', () => {
    mockReducedMotion(true);
    render(<FoundationDemo />);

    expect(screen.getByTestId('reduced-motion-indicator').textContent).toContain(
      'prefers-reduced-motion: reduce',
    );
    const siblingA = screen.getByTestId('animated-sibling-a');
    expect(siblingA.getAttribute('style')).toContain('--df-duration-instant');
  });

  it('isolates loading states and component faults from sibling sections', () => {
    mockReducedMotion(false);
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(<FoundationDemo />);

    fireEvent.click(screen.getByRole('button', { name: 'Show Skeleton' }));
    expect(screen.getByRole('status')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Trigger Component Fault' }));
    expect(screen.getByRole('alert').textContent).toContain('Isolated Component Error');

    // Sibling cards remain rendered and interactive
    expect(screen.getByTestId('typography-demo-card')).toBeTruthy();
    expect(screen.getByTestId('button-demo-card')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Replay Sibling B' }));
    expect(screen.getByTestId('replay-count-b').textContent).toBe('1');

    consoleSpy.mockRestore();
  });
});
