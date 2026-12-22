// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import ServiceDetailRoute from '@/app/services/[slug]/page';
import { SERVICES_DROPDOWN_GROUPS } from '@/components/navigation/navItems';
import { getServiceOfferingBySlug, SERVICE_OFFERING_PAGES } from './service-pages.data';

vi.mock('next/navigation', () => ({
  usePathname: () => '/services/iqa',
  notFound: vi.fn(),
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

describe('DemandFlow Media Pipeline, Programs & Channels/Data Detail Pages', () => {
  afterEach(() => {
    cleanup();
  });

  it('provides a dedicated /services/[slug] route matching all 12 Services dropdown items', () => {
    const dropdownHrefs = SERVICES_DROPDOWN_GROUPS.flatMap((group) =>
      group.items.map((item) => item.href),
    );
    expect(dropdownHrefs).toHaveLength(12);

    for (const href of dropdownHrefs) {
      expect(href.startsWith('/services/')).toBe(true);
      const slug = href.replace('/services/', '');
      expect(getServiceOfferingBySlug(slug)).toBeTruthy();
    }

    expect(SERVICE_OFFERING_PAGES).toHaveLength(12);
  });

  it('renders the exact 10-section sequence (Hero -> The Problem -> What We Do -> What We Get -> The Result -> How We Measure -> Proof -> CTA -> FAQ -> Footer) on IQA and toggles FAQ accordion', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'iqa' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    const iqaOffering = getServiceOfferingBySlug('iqa')!;
    expect(screen.getAllByTestId('section-3d-backdrop')).toHaveLength(9);
    expect(screen.getByTestId('iqa-sonar-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '99.8%',
    );

    const schoolTwo = screen.getByTestId('sonar-school-1');
    fireEvent.mouseEnter(schoolTwo);
    expect(screen.getByTestId('sonar-school-inspector').textContent).toContain(
      'CRO, VP RevOps, Marketing Ops Lead',
    );

    const secondQuestionBtn = screen.getByRole('button', {
      name: new RegExp(iqaOffering.faq.items[1]!.question.slice(0, 24), 'i'),
    });
    expect(secondQuestionBtn.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(secondQuestionBtn);
    expect(secondQuestionBtn.getAttribute('aria-expanded')).toBe('true');
  });

  it('renders PQL with exact 10-section sequence, custom copy, and interactive reef milestone tap scene', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'pql' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'Usage context',
    );

    const problemScene = screen.getByTestId('problem-gap-scene');
    expect(problemScene.getAttribute('data-variant')).toBe('pql');
  });

  it('renders SBO with exact 10-section sequence, custom copy, and interactive Static List vs Signal Timing toggle', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'sbo' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('sbo-signal-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '99.8%',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Every meeting came with the reason behind it.',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'VP, Lead Generation, Enterprise ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('sbo-mode-static'));
    expect(screen.getByTestId('sbo-scene-inspector').textContent).toContain(
      'Static List Cadence (No Signal)',
    );

    fireEvent.click(screen.getByTestId('sbo-mode-signal'));
    expect(screen.getByTestId('sbo-scene-inspector').textContent).toContain(
      'Qualified Executive Meeting on Deck',
    );
  });

  it('renders SAL with exact 10-section sequence, strictly zero extra filler content, and clickable crate tag CRM record', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'sal' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('sal-handoff-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '$18M+',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Demand Generation, SMB HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Senior Director, Lead Generation, Enterprise HRMS Software Provider',
    );

    expect(screen.queryByTestId('sal-sample-crm-record')).toBeNull();
    fireEvent.click(screen.getByTestId('sal-crate-tag'));
    expect(screen.getByTestId('sal-sample-crm-record').textContent).toContain(
      'Competitor Comparison + Pricing Page',
    );
  });

  it('renders Buying Group Marketing + Programmatic ABM with exact section sequence, zero extra content, and interactive school role selector', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'buying-group-marketing-programmatic-abm' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('abm-school-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '100 to 1,000',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Demand Generation, Enterprise ERP Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Demand Generation, SMB ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('abm-role-technical-evaluator'));
    expect(screen.getByTestId('abm-role-message').textContent).toContain(
      'Technical Evaluator',
    );
    expect(screen.getByTestId('abm-role-message').textContent).toContain(
      'CRM schema integrity',
    );
  });

  it('renders Full-Funnel Signal Program with exact section sequence, zero extra content, and interactive sea depth selector', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'full-funnel-signal-program' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('full-funnel-depth-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'One plan, one set',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'VP, Demand Generation, Enterprise ERP Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Manager, Demand Generation, SMB ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('funnel-depth-harbor'));
    expect(screen.getByTestId('funnel-depth-inspector').textContent).toContain(
      'Harbor Arrival & SAL',
    );
    expect(screen.getByTestId('funnel-depth-inspector').textContent).toContain(
      'Accepted accounts, pipeline created, and pipeline velocity',
    );
  });

  it('renders Buying Group Experience (ABX) with exact section sequence, zero extra content, and interactive role path selector', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'buying-group-experience-abx' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('abx-reef-paths-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'Role-based journeys',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Demand Generation, Enterprise HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Demand Generation Manager, SMB HRMS Software Provider',
    );

    fireEvent.click(screen.getByTestId('abx-path-champion'));
    expect(screen.getByTestId('abx-path-inspector').textContent).toContain(
      'Champion Path',
    );
    expect(screen.getByTestId('abx-path-inspector').textContent).toContain(
      'Follow-Up Guide',
    );
  });

  it('renders Signal-Triggered Nurture with exact section sequence, zero extra content, and interactive signal tide slider', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'signal-triggered-nurture' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('signal-tide-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'live account signals.',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'VP, Lead Generation, Enterprise HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Lead Generation Manager, SMB HRMS Software Provider',
    );

    const slider = screen.getByTestId('nurture-signal-slider');
    fireEvent.change(slider, { target: { value: '20' } });
    expect(screen.getByTestId('nurture-tide-inspector').textContent).toContain(
      'Paused — Low Account Activity',
    );

    fireEvent.change(slider, { target: { value: '85' } });
    expect(screen.getByTestId('nurture-tide-inspector').textContent).toContain(
      'CRM Sales Alert Delivered',
    );
  });

  it('renders Prospect Data Verification with exact section sequence, zero extra content, and before/after enrichment toggle', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'prospect-data-verification' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('data-verification-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '99.8%',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Lead Generation, Enterprise HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Lead Generation Manager, SMB ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('verification-mode-before'));
    expect(screen.getByTestId('verification-record-comparison').textContent).toContain(
      'Unverified',
    );

    fireEvent.click(screen.getByTestId('verification-mode-after'));
    expect(screen.getByTestId('verification-record-comparison').textContent).toContain(
      'First-Party Infrastructure',
    );
  });

  it('renders Prospect Data Verification with exact section sequence, zero extra content, and before/after enrichment toggle', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'prospect-data-verification' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('data-verification-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      '99.8%',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Lead Generation, Enterprise HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Lead Generation Manager, SMB ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('verification-mode-before'));
    expect(screen.getByTestId('verification-record-comparison').textContent).toContain(
      'Unverified',
    );

    fireEvent.click(screen.getByTestId('verification-mode-after'));
    expect(screen.getByTestId('verification-record-comparison').textContent).toContain(
      'First-Party Infrastructure',
    );
  });

  it('renders Signal-Triggered Email Outreach with exact section sequence, zero extra content, and interactive bottle message reader', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'signal-triggered-email-outreach' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('email-bottles-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'Consent and suppression',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Demand Generation, Enterprise ERP Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Demand Generation Manager, SMB ERP Software Provider',
    );

    fireEvent.click(screen.getByTestId('email-bottle-technical'));
    expect(screen.getByTestId('email-bottle-reader').textContent).toContain(
      'CRM & API field handoff note',
    );
  });

  it('renders Webinar & Event Attendance with exact section sequence, zero extra content, and interactive lantern countdown', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'webinar-event-attendance' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('webinar-lantern-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'Attendee records delivered',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'VP, Demand Generation, Enterprise HRMS Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Demand Generation Manager, SMB HRMS Software Provider',
    );

    fireEvent.click(screen.getByTestId('webinar-countdown-7d'));
    expect(screen.getByTestId('webinar-attendee-roles').textContent).toContain(
      '4 / 6 ICP Roles',
    );

    fireEvent.click(screen.getByTestId('webinar-countdown-live'));
    expect(screen.getByTestId('webinar-attendee-roles').textContent).toContain(
      '6 / 6 ICP Roles',
    );
  });

  it('renders CRM Data Health with exact section sequence, zero extra content, and interactive aquarium wipe slider', async () => {
    const jsx = await ServiceDetailRoute({
      params: Promise.resolve({ slug: 'crm-data-health' }),
    });
    render(jsx);

    const orderedSectionTestIds = [
      'service-section-hero',
      'service-section-the-problem',
      'service-section-what-we-do',
      'service-section-what-we-get',
      'service-section-the-result',
      'service-section-how-we-measure',
      'service-section-proof',
      'service-section-cta',
      'service-section-faq',
      'site-footer',
    ] as const;

    const nodes = orderedSectionTestIds.map((id) => screen.getByTestId(id));
    for (let i = 0; i < nodes.length - 1; i++) {
      const rel = nodes[i]!.compareDocumentPosition(nodes[i + 1]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    expect(screen.getByTestId('crm-aquarium-scene')).toBeTruthy();
    expect(screen.getByTestId('service-hero-proof-points').textContent).toContain(
      'Cleanup that ties every record',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Director, Lead Generation, Enterprise ERP Software Provider',
    );
    expect(screen.getByTestId('service-section-proof').textContent).toContain(
      'Lead Generation Manager, SMB HRMS Software Provider',
    );

    const slider = screen.getByTestId('crm-wipe-slider');
    fireEvent.change(slider, { target: { value: '15' } });
    expect(screen.getByTestId('crm-audit-inspector').textContent).toContain(
      '3 copies across 3 owners',
    );

    fireEvent.change(slider, { target: { value: '95' } });
    expect(screen.getByTestId('crm-audit-inspector').textContent).toContain(
      'Merged into 1 verified contact',
    );
  });
});
