import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  SERVICE_CATALOG_GROUPS,
  SERVICES_FAQ_ITEMS,
} from '@/features/services/services.data';
import { ServicesOverviewPage } from '@/features/services/ServicesOverviewPage';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'B2B Demand Generation Services',
  description:
    'Twelve B2B demand generation services built on buying signals: intent, buying groups, outbound, ABM, data and sales handoff.',
  path: '/services',
  keywords: [
    'B2B demand generation services',
    'demand generation services for enterprise',
    'account-based marketing services',
    'intent data services',
    'B2B pipeline generation',
    'appointment setting services',
  ],
});

export default function ServicesPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'B2B Demand Generation Services',
          description:
            'Twelve B2B demand generation services built on buying signals: intent, buying groups, outbound, ABM, data and sales handoff.',
          url: pageUrl,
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
          '@type': 'ItemList',
          name: `${SITE_NAME} B2B Services`,
          url: pageUrl,
          itemListElement: SERVICE_CATALOG_GROUPS.flatMap((group) =>
            group.services.map((service, index) => ({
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
                url: `${siteUrl}/services/${service.slug}`,
              },
            })),
          ),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: SERVICES_FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Services',
              item: pageUrl,
            },
          ],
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
