// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import CareersPage from '@/app/careers/page';
import {
  SAMPLE_JOB_OPENINGS,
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

  it('renders Hero -> Open Position -> Photography -> Pillars of Growth -> FAQ -> Footer in sequence', () => {
    const { container } = render(<CareersPage />);

    const activeNav = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelector('a[href="/careers"]');
    expect(activeNav?.getAttribute('aria-current')).toBe('page');

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'careers-hero-section',
      'open-positions-section',
      'life-at-demandflow-section',
      'why-work-section',
      'careers-faq-section',
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Build Your Future With DemandFlow Media',
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Current Career Opportunities',
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Photography & Life at DemandFlow Media',
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Six Pillars of Career Growth at DemandFlow Media',
      }),
    ).toBeTruthy();
    for (const pillar of WHY_WORK_WITH_US_ITEMS) {
      expect(screen.getByText(pillar.title)).toBeTruthy();
    }

    const secondFaqButton = screen.getByRole('button', {
      name: /Do you offer remote, hybrid, or on-site roles\?/i,
    });
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(secondFaqButton);
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('true');
  });

  it('filters open positions, triggers empty state, and pre-fills inline application form via Apply Now', () => {
    render(<CareersPage />);

    fireEvent.change(screen.getByTestId('careers-filter-department'), {
      target: { value: 'Software Development' },
    });
    expect(
      screen.getByTestId('careers-jobs-list').querySelectorAll('article').length,
    ).toBe(1);

    // Selecting Remote while Software Development (Hybrid) is chosen shows empty state
    fireEvent.change(screen.getByTestId('careers-filter-location'), {
      target: { value: 'Remote' },
    });
    expect(screen.getByTestId('careers-empty-positions')).toBeTruthy();

    fireEvent.click(screen.getByTestId('careers-empty-reset'));
    const allCards = screen.getByTestId('careers-jobs-list').querySelectorAll('article');
    expect(allCards.length).toBe(SAMPLE_JOB_OPENINGS.length);

    expect(screen.queryByTestId('careers-application-form')).toBeNull();

    // Apply Now opens inline form and pre-fills position & department
    const firstJob = SAMPLE_JOB_OPENINGS[0]!;
    fireEvent.click(screen.getByTestId(`job-apply-btn-${firstJob.id}`));
    expect(screen.getByTestId('careers-application-form')).toBeTruthy();
    expect((screen.getByTestId('app-input-position') as HTMLInputElement).value).toBe(
      firstJob.title,
    );
    expect((screen.getByTestId('app-input-department') as HTMLSelectElement).value).toBe(
      firstJob.department,
    );
  });

  it('validates file uploads and never fakes success when backend API fails', async () => {
    render(<CareersPage />);

    const firstJob = SAMPLE_JOB_OPENINGS[0]!;
    fireEvent.click(screen.getByTestId(`job-apply-btn-${firstJob.id}`));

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
      target: { value: firstJob.title },
    });
    fireEvent.change(screen.getByTestId('app-input-department'), {
      target: { value: 'Software Development' },
    });
    fireEvent.change(screen.getByTestId('app-input-experience'), {
      target: { value: '4 years' },
    });
    fireEvent.change(screen.getByTestId('app-input-location'), {
      target: { value: 'Hybrid' },
    });
    fireEvent.change(screen.getByTestId('app-input-message'), {
      target: { value: 'Experienced Next.js, TypeScript, and PostgreSQL developer.' },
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
            position: firstJob.title,
            department: 'Software Development',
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
