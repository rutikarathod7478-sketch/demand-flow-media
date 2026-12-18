import type { ReadinessPayload } from '@demandflow/shared';
import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Container } from '@/components/layout/Container';
import { SystemStatusPanel } from '@/features/system-status/SystemStatusPanel';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { fetchApiReadiness } from '@/services/apiClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'System Status & Readiness',
  description:
    'Live API and PostgreSQL database connectivity diagnostics for DemandFlow Media.',
  path: '/system-status',
  noIndex: true,
});

export default async function SystemStatusPage() {
  let initialReadiness: ReadinessPayload | null = null;
  let initialError: string | null = null;

  try {
    initialReadiness = await fetchApiReadiness();
  } catch (error) {
    initialError = error instanceof Error ? error.message : 'Unable to reach backend API';
  }

  return (
    <main>
      <Container>
        <ErrorBoundary fallbackTitle="Failed to render system status">
          <SystemStatusPanel
            initialReadiness={initialReadiness}
            initialError={initialError}
          />
        </ErrorBoundary>
      </Container>
    </main>
  );
}
