// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import WhoWeArePage from '@/app/who-we-are/page';
import {
  IN_SHORT_SERVICES,
  REVENUE_ENGINEERING_CAPABILITIES,
} from '@/features/who-we-are/whoWeAre.data';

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

  it('reuses navbar & footer and renders Hero -> About -> Mission & Vision -> Revenue Engineering -> In Short Services -> Leaders -> FAQ -> Footer in sequence', () => {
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
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();
  });

  it('renders section content accurately, honest leadership placeholders, and working FAQ accordion', () => {
    render(<WhoWeArePage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Driving Growth Through Smarter Demand Generation',
      }),
    ).toBeTruthy();

    expect(screen.getByText('About DemandFlow Media')).toBeTruthy();
    expect(screen.getByText('Our Mission and Our Vision')).toBeTruthy();
    expect(screen.getByText('Our Revenue Engineering Capabilities')).toBeTruthy();
    expect(screen.getByText('In Short Services')).toBeTruthy();
    expect(screen.getByText('Leaders')).toBeTruthy();

    for (const cap of REVENUE_ENGINEERING_CAPABILITIES) {
      expect(screen.getByText(cap.title)).toBeTruthy();
    }
    for (const service of IN_SHORT_SERVICES) {
      expect(screen.getByText(service.title)).toBeTruthy();
    }

    expect(screen.getAllByText(/Placeholder/i).length).toBeGreaterThan(0);

    const secondFaqButton = screen.getByRole('button', {
      name: /What do you mean by Revenue Engineering Capabilities\?/i,
    });
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(secondFaqButton);
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('true');

    const auditCta = screen.getByRole('link', { name: /Request Your Signal Audit/i });
    expect(auditCta.getAttribute('href')).toBe('/contact-us');
  });
});
