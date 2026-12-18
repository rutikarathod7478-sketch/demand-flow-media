// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import MqlServicesRoute from '@/app/services/mql/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/services/mql',
}));

beforeAll(() => {
  if (typeof window.IntersectionObserver === 'undefined') {
    window.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = '';
      thresholds = [];
    } as unknown as typeof window.IntersectionObserver;
  }
});

describe('DemandFlow Media 3D MQL Services Page (/services/mql)', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders sitewide Navbar, floating MQL sub-bar, all 9 consecutive vertical sections in exact order, and Footer', async () => {
    render(<MqlServicesRoute />);

    const orderedSectionIds = [
      'mql-floating-subbar',
      'mql-section-1-hero',
      'mql-section-2-problem',
      'mql-section-3-what-we-do',
      'mql-section-4-what-you-get',
      'mql-section-5-result',
      'mql-section-6-measure',
      'mql-section-7-testimonial',
      'mql-section-8-cta',
      'mql-section-9-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getAllByTestId('section-3d-backdrop')).toHaveLength(9);
    expect(screen.getByTestId('mql-3d-hero-hourglass')).toBeTruthy();
    expect(screen.getByTestId('mql-3d-cta-rocket')).toBeTruthy();
    expect(screen.getByTestId('mql-3d-faq-question')).toBeTruthy();
  });

  it('supports Watch Story modal, testimonial carousel dot switching, and single-open FAQ accordion', () => {
    render(<MqlServicesRoute />);

    expect(screen.queryByTestId('mql-story-modal')).toBeNull();
    fireEvent.click(screen.getByTestId('mql-watch-story-btn'));
    expect(screen.getByTestId('mql-story-modal')).toBeTruthy();
    fireEvent.click(screen.getByTestId('mql-story-close'));
    expect(screen.queryByTestId('mql-story-modal')).toBeNull();

    expect(screen.getByTestId('mql-testimonial-card').textContent).toContain(
      'Alex Johnson',
    );
    fireEvent.click(screen.getByTestId('mql-testimonial-dot-1'));
    expect(screen.getByTestId('mql-testimonial-card').textContent).toContain(
      'Maya Patel',
    );

    const firstFaq = screen.getByRole('button', { name: 'What is an MQL?' });
    const secondFaq = screen.getByRole('button', { name: 'How do you qualify leads?' });
    expect(firstFaq.getAttribute('aria-expanded')).toBe('true');
    expect(secondFaq.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(secondFaq);
    expect(firstFaq.getAttribute('aria-expanded')).toBe('false');
    expect(secondFaq.getAttribute('aria-expanded')).toBe('true');
  });
});
