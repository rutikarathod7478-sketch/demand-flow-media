// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import ServicesPage from '@/app/services/page';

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

describe('DemandFlow Media Vertical Scroll-Driven 3D Hourglass Services Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders five vertical stage sections with clean dividers and the unbroken scroll-driven hourglass', () => {
    const { container } = render(<ServicesPage />);

    expect(screen.getByTestId('services-scroll-3d-page')).toBeTruthy();
    expect(screen.getByTestId('services-hero-section')).toBeTruthy();

    const orderedIds = ['mql', 'hql', 'bant', 'sql', 'appointment'] as const;
    const sections = orderedIds.map((id) => screen.getByTestId(`stage-section-${id}`));

    for (let i = 0; i < sections.length - 1; i++) {
      const relation = sections[i]!.compareDocumentPosition(sections[i + 1]!);
      expect(relation & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    for (const id of orderedIds) {
      expect(screen.getByTestId(`stage-divider-${id}`)).toBeTruthy();
      expect(screen.getByTestId(`hourglass-tier-${id}`)).toBeTruthy();
      expect(
        screen
          .getByTestId(`stage-section-${id}`)
          .style.getPropertyValue('--stage-slide-x'),
      ).toBe('0px');
    }

    const hourglass = screen.getByTestId('services-3d-hourglass');
    expect(hourglass.getAttribute('data-scroll-progress')).toBe('0.00');
    expect(screen.getByTestId('hourglass-cascade-canvas')).toBeTruthy();

    const hourglassImg = screen.getByAltText(
      /DemandFlow Media Continuous 3D Glass Hourglass/i,
    ) as HTMLImageElement;
    expect(hourglassImg.getAttribute('src')).toContain(
      'lead-qualification-hourglass.png',
    );

    for (const anchorId of [
      'abm',
      'email-marketing',
      'content-syndication',
      'b2b-lead-generation',
      'demand-generation',
      'lead-nurturing',
    ]) {
      expect(container.querySelector(`#${anchorId}`)).toBeTruthy();
    }

    const bottomCta = screen.getByTestId('services-bottom-cta');
    expect(bottomCta.textContent).toContain('Ready to Connect Your Funnel to');
    expect(bottomCta.textContent).toContain('Qualified Sales Meetings?');
    expect(
      screen.getByRole('link', { name: /Schedule a Consultation/i }).getAttribute('href'),
    ).toBe('/contact-us');
  });

  it('drives 3D scroll variables strictly from stage scroll positions when jumping across stages', async () => {
    render(<ServicesPage />);

    const hourglass = screen.getByTestId('services-3d-hourglass');
    expect(hourglass.getAttribute('data-active-stage')).toBe('mql');

    fireEvent.click(screen.getByTestId('hourglass-tier-bant'));
    expect(hourglass.getAttribute('data-active-stage')).toBe('bant');
    expect(hourglass.getAttribute('data-scroll-progress')).toBe('0.50');
    expect(hourglass.style.getPropertyValue('--hg-pan-y')).toBe('-41.5%');

    fireEvent.click(screen.getByRole('button', { name: /05\s*Appointment/i }));
    expect(hourglass.getAttribute('data-active-stage')).toBe('appointment');
    expect(hourglass.getAttribute('data-scroll-progress')).toBe('1.00');
    expect(hourglass.style.getPropertyValue('--hg-pan-y')).toBe('-14.5%');
    expect(hourglass.style.getPropertyValue('--hg-scale')).toBe('0.96');

    // Verify back-scroll retracts an offscreen stage card smoothly back left
    const hqlSection = screen.getByTestId('stage-section-hql');
    vi.spyOn(hqlSection, 'getBoundingClientRect').mockReturnValue({
      top: 900,
      bottom: 1200,
      left: 0,
      right: 500,
      width: 500,
      height: 300,
      x: 0,
      y: 900,
      toJSON: () => ({}),
    });
    fireEvent.scroll(window);
    await vi.waitFor(() => {
      expect(hqlSection.style.getPropertyValue('--stage-slide-x')).toBe('-180px');
      expect(hqlSection.style.getPropertyValue('--stage-opacity')).toBe('0');
    });
  });
});
