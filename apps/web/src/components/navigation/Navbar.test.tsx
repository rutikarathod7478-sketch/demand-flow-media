// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Navbar } from './Navbar';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Navbar Services Hover Dropdown', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('opens the 3-group Services dropdown on hover with exact Pipeline, Programs, and Channels & Data items', () => {
    render(<Navbar />);

    expect(screen.queryByTestId('services-dropdown-menu')).toBeNull();

    const servicesLink = screen.getByRole('link', { name: 'Services' });
    const servicesListItem = servicesLink.closest('li');
    expect(servicesListItem).toBeTruthy();

    fireEvent.mouseEnter(servicesListItem!);
    const dropdown = screen.getByTestId('services-dropdown-menu');
    expect(dropdown).toBeTruthy();

    expect(screen.getByTestId('services-dropdown-group-pipeline')).toBeTruthy();
    expect(screen.getByTestId('services-dropdown-group-programs')).toBeTruthy();
    expect(screen.getByTestId('services-dropdown-group-channels-data')).toBeTruthy();

    for (const expectedLabel of [
      'Pipeline',
      'IQA',
      'PQL',
      'SBO',
      'SAL',
      'Programs',
      'Buying Group Marketing + Programmatic ABM',
      'Full-Funnel Signal Program',
      'Buying Group Experience – ABX',
      'Signal-Triggered Nurture',
      'Channels & Data',
      'Prospect Data Verification',
      'Signal-Triggered Email Outreach',
      'Webinar & Event Attendance',
      'CRM Data Health',
    ]) {
      expect(screen.getByText(expectedLabel)).toBeTruthy();
    }

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByTestId('services-dropdown-menu')).toBeNull();
  });
});
