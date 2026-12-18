import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqSection } from '@/features/home/FaqSection';
import { FinalCtaSection } from '@/features/home/FinalCtaSection';
import { HeroSection } from '@/features/home/HeroSection';
import { HowWeWorkSection } from '@/features/home/HowWeWorkSection';
import { IntroShowcase } from '@/features/home/IntroShowcase';
import { NumberingSection } from '@/features/home/NumberingSection';
import { ServicesSection } from '@/features/home/ServicesSection';
import { TestimonialsSection } from '@/features/home/TestimonialsSection';
import { TrustLogosSection } from '@/features/home/TrustLogosSection';
import { WhyChooseUsSection } from '@/features/home/WhyChooseUsSection';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'B2B Demand Generation & Lead Generation Agency',
  description:
    'Turn targeted B2B intent into predictable revenue pipeline. DemandFlow Media delivers Account-Based Marketing (ABM), Email Marketing, Content Syndication, B2B Lead Generation, and Demand Generation.',
  path: '/',
  keywords: [
    'B2B Demand Generation',
    'B2B Lead Generation',
    'Account-Based Marketing (ABM)',
    'Content Syndication',
    'B2B Email Marketing',
    'Enterprise Pipeline Growth',
    'DemandFlow Media',
  ],
});

export default function HomePage() {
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
            'Enterprise B2B demand generation and lead generation company specializing in ABM, email marketing, content syndication, and qualified pipeline growth.',
          sameAs: ['https://www.linkedin.com', 'https://x.com'],
        }}
      />
      <IntroShowcase />
      <Navbar dockLogoOnIntro />
      <main>
        <ErrorBoundary fallbackTitle="Unable to render homepage content">
          <HeroSection />
          <ServicesSection />
          <HowWeWorkSection />
          <WhyChooseUsSection />
          <TestimonialsSection />
          <FaqSection />
          <FinalCtaSection />
          <NumberingSection />
          <TrustLogosSection />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
