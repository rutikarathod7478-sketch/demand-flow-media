import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { InShortServicesSection } from '@/features/who-we-are/InShortServicesSection';
import { MissionAndVisionSection } from '@/features/who-we-are/MissionAndVisionSection';
import { OurStorySection } from '@/features/who-we-are/OurStorySection';
import { OurTeamSection } from '@/features/who-we-are/OurTeamSection';
import { RevenueEngineeringSection } from '@/features/who-we-are/RevenueEngineeringSection';
import { WhoWeAreFaqSection } from '@/features/who-we-are/WhoWeAreFaqSection';
import { WhoWeAreHeroSection } from '@/features/who-we-are/WhoWeAreHeroSection';
import { WHO_WE_ARE_FAQ_ITEMS } from '@/features/who-we-are/whoWeAre.data';
import { FinalCtaSection } from '@/features/home/FinalCtaSection';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'About DemandFlow Media | B2B Demand Generation Partner',
  description:
    'DemandFlow Media has helped enterprise and SMB revenue teams find in-market accounts and reach buying groups since 2020.',
  path: '/who-we-are',
  keywords: [
    'B2B demand generation company',
    'about DemandFlow Media',
    'demand generation partner',
    'signal-based demand generation company',
    'B2B pipeline partner',
  ],
});

export default function WhoWeArePage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_NAME,
          url: siteUrl,
          logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          description:
            'DemandFlow Media is a B2B demand generation partner helping enterprise and SMB revenue teams find in-market accounts and reach buying groups since 2020.',
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${SITE_NAME} | B2B Demand Generation Partner`,
          url: `${siteUrl}/who-we-are`,
          mainEntity: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: WHO_WE_ARE_FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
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
              name: 'Who We Are',
              item: `${siteUrl}/who-we-are`,
            },
          ],
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display the Who We Are page.">
          <WhoWeAreHeroSection />
          <OurStorySection />
          <MissionAndVisionSection />
          <RevenueEngineeringSection />
          <InShortServicesSection />
          <OurTeamSection />
          <WhoWeAreFaqSection />
          <FinalCtaSection />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
