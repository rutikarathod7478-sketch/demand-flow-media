// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import CareersPage from '@/app/careers/page';
import {
  CAREERS_FAQ_ITEMS,
  HIRING_AREAS,
  HIRING_PROCESS_STAGES,
  WHAT_WE_LOOK_FOR,
  WHY_WORK_WITH_US_ITEMS,
} from '@/features/careers/careers.data';

vi.mock('next/navigation', () => ({
  usePathname: () => '/careers',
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

describe('DemandFlow Media Careers Page', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders Hero -> Why work with us -> Where we hire -> Open roles -> Application form -> How we hire -> What we look for -> CTA -> FAQ -> Footer in sequence', () => {
    const { container } = render(<CareersPage />);

    const activeNav = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelector('a[href="/careers"]');
    expect(activeNav?.getAttribute('aria-current')).toBe('page');

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'careers-hero-section',
      'why-work-section',
      'where-we-hire-section',
      'open-positions-section',
      'application-form-section',
      'hiring-process-section',
      'what-we-look-for-section',
      'careers-final-cta-section',
      'careers-faq-section',
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Help B2B teams find buyers while they are still deciding',
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Why work with us' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Where we hire' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Open roles' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'How we hire' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What we look for' }),
    ).toBeTruthy();

    for (const pillar of WHY_WORK_WITH_US_ITEMS) {
      expect(screen.getByText(pillar.title)).toBeTruthy();
    }
    for (const area of HIRING_AREAS) {
      expect(screen.getByText(area.title)).toBeTruthy();
    }
    for (const stage of HIRING_PROCESS_STAGES) {
      expect(screen.getByText(stage.title)).toBeTruthy();
    }
    for (const item of WHAT_WE_LOOK_FOR) {
      expect(screen.getByText(item.title)).toBeTruthy();
    }

    // No confirmed open roles -> spec empty-state message with mailto
    expect(screen.getByTestId('careers-empty-positions').textContent).toContain(
      'We have no open roles listed right now',
    );
    expect(
      screen.getByTestId('careers-empty-positions').querySelector('a')?.getAttribute('href'),
    ).toBe('mailto:hr@demandflowmedia.com');

    // Primary CTA is a mailto resume link
    expect(screen.getByTestId('careers-resume-cta').getAttribute('href')).toBe(
      'mailto:hr@demandflowmedia.com',
    );
    expect(screen.getByTestId('careers-apply-today-cta').getAttribute('href')).toBe(
      'mailto:hr@demandflowmedia.com',
    );

    // FAQ accordion toggles
    const firstFaq = screen.getByRole('button', {
      name: new RegExp(CAREERS_FAQ_ITEMS[0]!.question, 'i'),
    });
    expect(firstFaq.getAttribute('aria-expanded')).toBe('true');
    const secondFaq = screen.getByRole('button', {
      name: new RegExp(CAREERS_FAQ_ITEMS[1]!.question, 'i'),
    });
    fireEvent.click(secondFaq);
    expect(secondFaq.getAttribute('aria-expanded')).toBe('true');
  });

  it('validates file uploads and never fakes success when backend API fails', async () => {
    render(<CareersPage />);

    // Invalid .txt extension rejected client-side
    const invalidFile = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    fireEvent.change(screen.getByTestId('app-input-resume'), {
      target: { files: [invalidFile] },
    });
    expect(screen.getByTestId('app-error-resume').textContent).toContain('.pdf');

    // Fill valid fields and valid PDF file
    fireEvent.change(screen.getByTestId('app-input-fullName'), {
      target: { value: 'Aarav Mehta' },
    });
    fireEvent.change(screen.getByTestId('app-input-email'), {
      target: { value: 'aarav@example.com' },
    });
    fireEvent.change(screen.getByTestId('app-input-phone'), {
      target: { value: '+91 9876543210' },
    });
    fireEvent.change(screen.getByTestId('app-input-position'), {
      target: { value: 'Demand Generation Specialist' },
    });
    fireEvent.change(screen.getByTestId('app-input-department'), {
      target: { value: 'Demand Generation & Campaign Operations' },
    });
    fireEvent.change(screen.getByTestId('app-input-experience'), {
      target: { value: '4 years' },
    });
    fireEvent.change(screen.getByTestId('app-input-location'), {
      target: { value: 'Hybrid' },
    });
    fireEvent.change(screen.getByTestId('app-input-message'), {
      target: { value: 'Experienced demand generation and ABM practitioner.' },
    });
    fireEvent.click(screen.getByTestId('app-input-consent'));

    const validPdf = new File(['%PDF-1.4 sample resume'], 'cv.pdf', {
      type: 'application/pdf',
    });
    fireEvent.change(screen.getByTestId('app-input-resume'), {
      target: { files: [validPdf] },
    });

    await waitFor(() => {
      expect(screen.getByText(/Ready: cv\.pdf/i)).toBeTruthy();
    });

    // Mock API failure -> must display error, NEVER false success
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          error: { code: 'SERVICE_UNAVAILABLE', message: 'Database unavailable' },
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    fireEvent.click(screen.getByTestId('app-submit-button'));
    await waitFor(() => {
      expect(screen.getByTestId('app-submit-error').textContent).toContain(
        'Database unavailable',
      );
    });
    expect(screen.queryByTestId('app-submit-success')).toBeNull();

    // Mock API success -> renders real server receipt
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          data: {
            id: 'uuid-1',
            referenceCode: 'DF-APP-20261209-XYZ123',
            fullName: 'Aarav Mehta',
            position: 'Demand Generation Specialist',
            department: 'Demand Generation & Campaign Operations',
            resumeFileName: 'cv.pdf',
            submittedAt: '2026-12-09T12:00:00.000Z',
          },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    fireEvent.click(screen.getByTestId('app-submit-button'));
    await waitFor(() => {
      expect(screen.getByTestId('app-submit-success').textContent).toContain(
        'DF-APP-20261209-XYZ123',
      );
    });
  });
});
