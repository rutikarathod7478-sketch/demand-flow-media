// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import ServicesPage from '@/app/services/page';
import { SERVICE_CATALOG_GROUPS } from '@/features/services/services.data';

vi.mock('next/navigation', () => ({
  usePathname: () => '/services',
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

describe('DemandFlow Media Services Overview Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders hero, three service groups, fit steps, segments, testimonials, CTA and FAQ', () => {
    const { container } = render(<ServicesPage />);

    expect(screen.getByTestId('services-hero-section')).toBeTruthy();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Pipeline services built on signals, not form fills/i,
      }),
    ).toBeTruthy();

    expect(screen.getByTestId('services-why-section')).toBeTruthy();
    expect(screen.getByText('Start with the account, not the form.')).toBeTruthy();

    const groupIds = ['pipeline-services', 'programs', 'channels-data'] as const;
    for (const id of groupIds) {
      expect(screen.getByTestId(`services-group-${id}`)).toBeTruthy();
    }

    const allServices = SERVICE_CATALOG_GROUPS.flatMap((g) => g.services);
    expect(allServices).toHaveLength(12);
    for (const service of allServices) {
      expect(screen.getByText(service.title)).toBeTruthy();
      expect(
        screen
          .getAllByRole('link', { name: /Learn more/i })
          .some((a) => a.getAttribute('href') === `/services/${service.slug}`),
      ).toBe(true);
    }

    expect(screen.getByTestId('services-fit-section')).toBeTruthy();
    expect(screen.getByText('Find')).toBeTruthy();
    expect(screen.getByText('Maintain')).toBeTruthy();

    expect(screen.getByTestId('services-segments-section')).toBeTruthy();
    expect(screen.getByText('Enterprise teams.')).toBeTruthy();
    expect(screen.getByText('SMB teams.')).toBeTruthy();

    expect(screen.getByTestId('services-testimonials-section')).toBeTruthy();
    expect(
      screen.getByText(/Every IQA arrives with the signal attached/i),
    ).toBeTruthy();

    const cta = screen.getByTestId('services-bottom-cta');
    expect(cta.textContent).toContain('Request a');
    expect(cta.textContent).toContain('Signal Audit');
    expect(
      screen
        .getAllByRole('link', { name: /Request a Signal Audit/i })[0]!
        .getAttribute('href'),
    ).toBe('/contact-us');

    expect(screen.getByTestId('services-faq-section')).toBeTruthy();
    const faqButton = screen.getByRole('button', {
      name: /Which service should we start with\?/i,
    });
    expect(faqButton.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(
      screen.getByRole('button', { name: /Can we combine services\?/i }),
    );
    expect(
      screen
        .getByRole('button', { name: /Can we combine services\?/i })
        .getAttribute('aria-expanded'),
    ).toBe('true');

    expect(container.querySelector('main')).toBeTruthy();
  });
});
