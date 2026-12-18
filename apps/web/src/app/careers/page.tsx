import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { CAREER_DEPARTMENTS } from '@/features/careers/careers.data';
import { CareersExperience } from '@/features/careers/CareersExperience';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers | Build Your Future With DemandFlow Media',
  description:
    'Explore B2B career opportunities at DemandFlow Media across Software Development, Digital Marketing, Sales & Business Development, Human Resources, Operations, and Content & Creative.',
  path: '/careers',
  keywords: [
    'DemandFlow Media Careers',
    'B2B Marketing Jobs',
    'Demand Generation Careers',
    ...CAREER_DEPARTMENTS,
  ],
});

export default function CareersPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Careers | ${SITE_NAME}`,
          url: `${siteUrl}/careers`,
          description:
            'Explore career departments, hiring process, workplace culture, and candidate application opportunities at DemandFlow Media.',
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          },
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display the careers portal.">
          <CareersExperience />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
