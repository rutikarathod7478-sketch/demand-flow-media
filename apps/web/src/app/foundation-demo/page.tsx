import type { Metadata } from 'next';
import { FoundationDemo } from '@/features/foundation-demo/FoundationDemo';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frontend Foundation Demo',
  description:
    'Internal component, design-token, and animation isolation verification view.',
  path: '/foundation-demo',
  noIndex: true,
});

export default function FoundationDemoPage() {
  return (
    <main>
      <FoundationDemo />
    </main>
  );
}
