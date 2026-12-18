// @vitest-environment jsdom
import { CONTACT_SERVICES } from '@demandflow/shared';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import ContactUsPage from '@/app/contact-us/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/contact-us',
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

describe('DemandFlow Media Contact Us Page', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders split layout with headline, direct queries card, world map pin, form card, and Footer with Contact Us active', () => {
    const { container } = render(<ContactUsPage />);

    const activeNav = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelector('a[href="/contact-us"]');
    expect(activeNav?.getAttribute('aria-current')).toBe('page');

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'contact-split-section',
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Do More With Less/i,
      }),
    ).toBeTruthy();
    expect(screen.getByTestId('contact-direct-card')).toBeTruthy();
    expect(screen.getByText('sales@demandflowmedia.com')).toBeTruthy();
    expect(screen.getByText('hello@demandflowmedia.com')).toBeTruthy();
    expect(screen.getByTestId('office-map-pin')).toBeTruthy();
    expect(screen.getByText('We are here')).toBeTruthy();
  });

  it('includes required fields and services, validates client-side, and respects backend submission outcome', async () => {
    render(<ContactUsPage />);

    const serviceSelect = screen.getByTestId('contact-input-service');
    const optionValues = Array.from(serviceSelect.querySelectorAll('option'))
      .map((opt) => opt.getAttribute('value'))
      .filter(Boolean);
    expect(optionValues).toEqual([...CONTACT_SERVICES]);

    fireEvent.change(screen.getByTestId('contact-input-email'), {
      target: { value: 'invalid-email' },
    });
    fireEvent.change(screen.getByTestId('contact-input-phone'), {
      target: { value: '12' },
    });
    fireEvent.click(screen.getByTestId('contact-submit-button'));
    expect(screen.getByTestId('contact-error-email')).toBeTruthy();
    expect(screen.getByTestId('contact-error-phone')).toBeTruthy();
    expect(screen.getByTestId('contact-error-country')).toBeTruthy();
    expect(screen.getByTestId('contact-error-budget')).toBeTruthy();
    expect(screen.getByTestId('contact-error-privacy')).toBeTruthy();

    fireEvent.change(screen.getByTestId('contact-input-fullName'), {
      target: { value: 'Rohan Sharma' },
    });
    fireEvent.change(screen.getByTestId('contact-input-email'), {
      target: { value: 'rohan@enterprisecloud.example' },
    });
    fireEvent.change(screen.getByTestId('contact-input-phone'), {
      target: { value: '+1 (555) 234-5678' },
    });
    fireEvent.change(screen.getByTestId('contact-input-company'), {
      target: { value: 'Enterprise Cloud Systems' },
    });
    fireEvent.change(screen.getByTestId('contact-input-country'), {
      target: { value: 'India' },
    });
    fireEvent.change(serviceSelect, {
      target: { value: 'Account-Based Marketing' },
    });
    fireEvent.change(screen.getByTestId('contact-input-budget'), {
      target: { value: '$15,000 – $35,000 / month' },
    });
    fireEvent.change(screen.getByTestId('contact-input-message'), {
      target: {
        value:
          'VP Marketing and RevOps leaders across North America and EMEA SaaS.',
      },
    });
    fireEvent.change(screen.getByTestId('contact-input-referral'), {
      target: { value: 'LinkedIn' },
    });
    fireEvent.click(screen.getByTestId('contact-input-privacy'));

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          error: {
            code: 'SERVICE_UNAVAILABLE',
            message: 'Enquiry database unavailable',
          },
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    fireEvent.click(screen.getByTestId('contact-submit-button'));
    await waitFor(() => {
      expect(screen.getByTestId('contact-submit-error').textContent).toContain(
        'Enquiry database unavailable',
      );
    });
    expect(screen.queryByTestId('contact-submit-success')).toBeNull();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          data: {
            id: 'enq-uuid-001',
            referenceCode: 'DF-ENQ-20261209-7A4B1C',
            fullName: 'Rohan Sharma',
            companyName: 'Enterprise Cloud Systems',
            serviceInterestedIn: 'Account-Based Marketing',
            submittedAt: '2026-12-09T14:00:00.000Z',
          },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    fireEvent.click(screen.getByTestId('contact-submit-button'));
    await waitFor(() => {
      expect(screen.getByTestId('contact-submit-success').textContent).toContain(
        'DF-ENQ-20261209-7A4B1C',
      );
    });
  });
});
