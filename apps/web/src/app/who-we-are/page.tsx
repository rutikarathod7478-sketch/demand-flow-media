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
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Who We Are | Driving Growth Through Smarter Demand Generation',
  description:
    'Discover DemandFlow Media — our signal-qualified B2B pipeline approach, mission and vision, revenue engineering capabilities, core services, leadership, and FAQs.',
  path: '/who-we-are',
  keywords: [
    'About DemandFlow Media',
    'B2B Revenue Engineering',
    'Signal-Qualified Pipeline',
    'Intent-Qualified Accounts',
    'Buying Group Marketing',
  ],
});

export default function WhoWeArePage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `Who We Are | ${SITE_NAME}`,
          url: `${siteUrl}/who-we-are`,
          mainEntity: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
            description:
              'DemandFlow Media delivers first-party buying signal intelligence, buying group marketing, programmatic ABM, and verified Sales Accepted Lead pipeline.',
          },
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
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
