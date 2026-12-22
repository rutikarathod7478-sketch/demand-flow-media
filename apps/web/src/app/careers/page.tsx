import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { CAREERS_FAQ_ITEMS } from '@/features/careers/careers.data';
import { CareersExperience } from '@/features/careers/CareersExperience';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers at DemandFlow Media | B2B Demand Generation Jobs',
  description:
    'Join DemandFlow Media. Explore careers in data, demand generation, outbound, sales and compliance, and send your resume to hr@demandflowmedia.com.',
  path: '/careers',
  keywords: [
    'B2B demand generation careers',
    'demand generation jobs',
    'B2B marketing jobs',
    'appointment setting jobs',
    'data research jobs',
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
          name: `Careers at ${SITE_NAME} | B2B Demand Generation Jobs`,
          url: `${siteUrl}/careers`,
          description:
            'Join DemandFlow Media. Explore careers in data, demand generation, outbound, sales and compliance.',
          isPartOf: {
            '@type': 'WebSite',
            name: SITE_NAME,
            url: siteUrl,
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Careers',
              item: `${siteUrl}/careers`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CAREERS_FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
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
