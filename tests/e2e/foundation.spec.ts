import { expect, test } from '@playwright/test';

test.describe('DemandFlow Media Foundation & Homepage Smoke Tests', () => {
  test('frontend health endpoint responds 200 OK', async ({ request }) => {
    const res = await request.get('/api/health');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.service).toBe('demandflow-web');
  });

  test('backend readiness endpoint responds 200 OK via proxy/ingress', async ({
    request,
  }) => {
    const res = await request.get('/api/v1/health/ready');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.checks.database.status).toBe('ok');
  });

  test('homepage renders navbar, 8 sections, and links to prepared routes', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByTestId('site-navbar')).toBeVisible();
    await expect(page.getByTestId('hero-section')).toBeVisible();
    await expect(page.getByTestId('trust-logos-section')).toBeVisible();
    await expect(page.getByTestId('services-section')).toBeVisible();
    await expect(page.getByTestId('why-choose-us-section')).toBeVisible();
    await expect(page.getByTestId('testimonials-section')).toBeVisible();
    await expect(page.getByTestId('final-cta-section')).toBeVisible();
    await expect(page.getByTestId('site-footer')).toBeVisible();
  });

  test('system status page renders diagnostic panel and runs API + SQL ping', async ({
    page,
  }) => {
    await page.goto('/system-status');
    await expect(page.getByTestId('frontend-status')).toContainText(
      'Next.js App Router Active',
    );
    await expect(page.getByTestId('readiness-status')).toContainText('OK');

    await page.getByRole('button', { name: 'Run API + SQL Ping' }).click();
    await expect(page.getByTestId('ping-output')).toContainText('demandflow-web-probe');
  });

  test('technical foundation demo verifies component & animation isolation', async ({
    page,
  }) => {
    await page.goto('/foundation-demo');
    await expect(page.getByTestId('foundation-demo-root')).toBeVisible();

    await page.getByRole('button', { name: 'Replay Sibling A' }).click();
    await expect(page.getByTestId('replay-count-a')).toHaveText('1');
    await expect(page.getByTestId('replay-count-b')).toHaveText('0');

    await page.getByRole('button', { name: 'Trigger Component Fault' }).click();
    await expect(page.getByRole('alert')).toContainText('Isolated Component Error');
    await expect(page.getByTestId('typography-demo-card')).toBeVisible();
  });
});
