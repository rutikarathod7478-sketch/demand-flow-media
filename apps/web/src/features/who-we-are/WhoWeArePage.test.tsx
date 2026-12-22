// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import WhoWeArePage from '@/app/who-we-are/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/who-we-are',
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

describe('DemandFlow Media Who We Are Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('reuses navbar & footer and renders all sections in sequence', () => {
    const { container } = render(<WhoWeArePage />);

    const activeNav = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelector('a[href="/who-we-are"]');
    expect(activeNav?.getAttribute('aria-current')).toBe('page');

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'who-hero-section',
      'about-demandflow-section',
      'mission-vision-section',
      'revenue-engineering-section',
      'in-short-services-section',
      'our-team-section',
      'who-faq-section',
      'final-cta-section',
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();
  });

  it('renders the new page copy, CTAs, testimonials, and FAQ accordion', () => {
    render(<WhoWeArePage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'We help B2B revenue teams find buyers while they are still deciding',
      }),
    ).toBeTruthy();

    for (const label of [
      'Our story',
      'What we believe',
      'What we do',
      'How we work with clients',
      'What clients say',
      'By the numbers',
      'Responsible with data',
      'Join us',
    ]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }

    expect(screen.getByText('99.8%')).toBeTruthy();
    expect(screen.getByText('$18M+')).toBeTruthy();
    expect(screen.getByText('Pipeline Services')).toBeTruthy();
    expect(screen.getByText('Channels & Data')).toBeTruthy();

    const salesCta = screen.getAllByRole('link', { name: /Talk to Our Sales Team/i })[0]!;
    expect(salesCta.getAttribute('href')).toBe('mailto:sales@demandflowmedia.com');

    const servicesCta = screen.getByRole('link', { name: /See our services/i });
    expect(servicesCta.getAttribute('href')).toBe('/services');

    const secondFaqButton = screen.getByRole('button', {
      name: /Do you sell lists\?/i,
    });
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(secondFaqButton);
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('true');
  });
});
