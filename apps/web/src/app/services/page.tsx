import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { DEMANDFLOW_SERVICES } from '@/features/services/services.data';
import { ServicesOverviewPage } from '@/features/services/ServicesOverviewPage';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'B2B Demand & Lead Generation Services',
  description:
    'Explore DemandFlow Media B2B marketing services including Account-Based Marketing (ABM), Email Marketing, Content Syndication, B2B Lead Generation, and integrated Demand Generation.',
  path: '/services',
  keywords: [
    'Account-Based Marketing ABM',
    'B2B Email Marketing',
    'Content Syndication Services',
    'B2B Lead Generation Agency',
    'Enterprise Demand Generation',
  ],
});

export default function ServicesPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `${SITE_NAME} B2B Services`,
          url: `${siteUrl}/services`,
          itemListElement: DEMANDFLOW_SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: {
                '@type': 'Organization',
                name: SITE_NAME,
                logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
              },
              url: `${siteUrl}/services#${service.id}`,
            },
          })),
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display Services information.">
          <ServicesOverviewPage />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
