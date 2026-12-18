import type { Metadata } from 'next';
import { PresenterExperiencePage } from '@/features/presenter-experience/PresenterExperiencePage';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive Digital Presenter Demo',
  description: 'Interactive 3D brand presenter integration preview for DemandFlow Media.',
  path: '/presenter-demo',
  noIndex: true,
});

export default function PresenterDemoPage() {
  return (
    <main>
      <PresenterExperiencePage />
    </main>
  );
}
