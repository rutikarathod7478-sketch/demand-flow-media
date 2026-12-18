// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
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

describe('DemandFlow Media Enterprise Homepage', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders the exact 6 navbar items and 8 homepage sections in strict sequence', () => {
    const { container } = render(<HomePage />);

    const introShowcase = screen.getByTestId('intro-showcase');
    const navbar = screen.getByTestId('site-navbar');
    expect(
      introShowcase.compareDocumentPosition(navbar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    const navLinks = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelectorAll('a');
    expect(Array.from(navLinks).map((a) => a.textContent)).toEqual([
      'Home',
      'Who We Are',
      'Blog',
      'Services',
      'Careers',
      'Contact Us',
    ]);

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'hero-section',
      'services-section',
      'how-we-work-section',
      'why-choose-us-section',
      'testimonials-section',
      'faq-section',
      'final-cta-section',
      'numbering-section',
      'trust-logos-section',
    ]);
    expect(screen.getAllByTestId('home-iqa-section-backdrop')).toHaveLength(10);
    expect(screen.getByTestId('site-footer')).toBeTruthy();
  });

  it('renders all 6 services, 6 why-choose-us themes, and final CTA text', () => {
    render(<HomePage />);

    expect(screen.getAllByText('IQA & Intent').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Buying Group ABM').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Signal Outbound').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Buying Enrichment').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PQL Capture').length).toBeGreaterThan(0);
    expect(screen.getAllByText('SAL Handoff').length).toBeGreaterThan(0);

    expect(
      screen.getAllByText('First-party data, not rented lists.').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText('Signal context, not signal noise.').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText('Buying group coverage, not single-contact targeting.').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText('Programmatic ABM at scale, not manual grind.').length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText('Pipeline velocity, not vanity metrics.').length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText('Native CRM delivery.').length).toBeGreaterThan(0);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Your Next Pipeline Is Not in a Form Fill\.\s*It Is in a Signal\./i,
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole('link', { name: /Request Your Signal Audit/i })
        .getAttribute('href'),
    ).toBe('/contact-us');
  });

  it('renders 6 testimonials in stacked split layout and toggles mobile navigation menu', () => {
    render(<HomePage />);

    const reviewsList = screen.getByTestId('testimonials-list');
    expect(reviewsList.querySelectorAll('article').length).toBe(6);
    expect(screen.getByTestId('testimonial-card-01')).toBeTruthy();
    expect(screen.getByTestId('testimonial-card-06')).toBeTruthy();

    expect(screen.getByTestId('services-sticker-grid').children.length).toBe(6);
    expect(screen.getByTestId('service-sticker-lead-nurturing')).toBeTruthy();
    expect(screen.queryByTestId('service-details-abm')).toBeNull();
    expect(screen.getByTestId('drop-target-slot-0')).toBeTruthy();

    const slotStickers = [
      'service-sticker-abm',
      'service-sticker-email-marketing',
      'service-sticker-content-syndication',
      'service-sticker-b2b-lead-generation',
      'service-sticker-demand-generation',
      'service-sticker-lead-nurturing',
    ] as const;

    const connectorPaths = new Set<string>();
    const connectorVariants = new Set<string>();
    slotStickers.forEach((stickerTestId, idx) => {
      const stickerNode = screen.getByTestId(stickerTestId);
      const connectorNode = screen.getByTestId(`service-drop-connector-${idx}`);
      const dropZoneNode = screen.getByTestId(`drop-target-slot-${idx}`);
      expect(
        stickerNode.compareDocumentPosition(connectorNode) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        connectorNode.compareDocumentPosition(dropZoneNode) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      const variant = connectorNode.getAttribute('data-connector-variant');
      const dAttr = connectorNode.querySelector('path')?.getAttribute('d');
      if (variant) connectorVariants.add(variant);
      if (dAttr) connectorPaths.add(dAttr);
    });
    expect(connectorVariants.size).toBe(6);
    expect(connectorPaths.size).toBe(6);

    fireEvent.click(screen.getByTestId('service-sticker-abm'));
    fireEvent.click(screen.getByTestId('drop-target-slot-0'));
    expect(screen.getByTestId('service-details-abm')).toBeTruthy();
    expect(screen.queryByTestId('drop-target-slot-0')).toBeNull();
    expect(screen.getByText('IQA Identification & Intent Mapping')).toBeTruthy();

    fireEvent.click(screen.getByTestId('service-sticker-lead-nurturing'));
    fireEvent.click(screen.getByTestId('drop-target-slot-5'));
    expect(screen.getByTestId('service-details-lead-nurturing')).toBeTruthy();
    expect(screen.getByText('SAL Handoff & CRM Pipeline Delivery')).toBeTruthy();
    expect(screen.getByTestId('services-reset-board')).toBeTruthy();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /How We Work: From Signal to SAL\./i,
      }),
    ).toBeTruthy();
    expect(screen.getByTestId('how-stage-market-signal-mapping')).toBeTruthy();
    expect(screen.getByTestId('how-stage-sal-handoff-crm')).toBeTruthy();
    expect(screen.getByTestId('how-title-zoom-dock')).toBeTruthy();
    expect(screen.getByTestId('how-step-zoom-0')).toBeTruthy();
    expect(screen.getByTestId('how-step-zoom-4')).toBeTruthy();

    const secondFaqButton = screen.getByRole('button', {
      name: /Do you still use BANT\?/i,
    });
    fireEvent.click(secondFaqButton);
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('true');

    expect(screen.getByTestId('numbering-section')).toBeTruthy();
    expect(screen.getAllByText('80.2M+').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /25\.1M\+/i }));
    expect(screen.getAllByText('25.1M+').length).toBe(2);

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(toggle);
    expect(screen.getByRole('navigation', { name: 'Mobile Navigation' })).toBeTruthy();
  });
});
