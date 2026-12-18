import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { MqlServicesPage } from '@/features/mql/MqlServicesPage';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'MQL Services – The Lead Qualification Journey',
  description:
    'From Awareness to Appointment with Precision. Explore DemandFlow Media MQL Services.',
  path: '/services/mql',
  keywords: [
    'MQL Services',
    'Lead Qualification Journey',
    'Marketing Qualified Leads',
    'B2B Demand Generation',
    SITE_NAME,
  ],
});

export default function MqlServicesRoute() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'MQL Services – The Lead Qualification Journey',
          serviceType: 'B2B Lead Qualification & Demand Generation',
          description: 'From Awareness to Appointment with Precision.',
          provider: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          },
          url: `${siteUrl}/services/mql`,
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display the MQL Services experience.">
          <MqlServicesPage />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
