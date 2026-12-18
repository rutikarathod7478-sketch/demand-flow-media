import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { IqaGlassStagePage } from '@/features/services/IqaGlassStagePage';
import {
  getServiceOfferingBySlug,
  SERVICE_OFFERING_SLUGS,
} from '@/features/services/service-pages.data';
import { ServiceOfferingPage } from '@/features/services/ServiceOfferingPage';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

interface ServiceDetailRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_OFFERING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const offering = getServiceOfferingBySlug(slug);

  if (!offering) {
    return { title: 'Service Not Found' };
  }

  return buildPageMetadata({
    title: offering.title,
    description: offering.hero.subtitle,
    path: `/services/${offering.slug}`,
    keywords: [
      offering.title,
      offering.shortName,
      offering.group,
      'B2B Demand Generation',
      SITE_NAME,
    ],
  });
}

export default async function ServiceDetailRoute({ params }: ServiceDetailRouteProps) {
  const { slug } = await params;
  const offering = getServiceOfferingBySlug(slug);

  if (!offering) {
    notFound();
  }

  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: offering.title,
          serviceType: offering.group,
          description: offering.hero.subtitle,
          provider: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          },
          url: `${siteUrl}/services/${offering.slug}`,
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display this service program.">
          {offering.slug === 'iqa' ? (
            <IqaGlassStagePage offering={offering} />
          ) : (
            <ServiceOfferingPage offering={offering} />
          )}
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
