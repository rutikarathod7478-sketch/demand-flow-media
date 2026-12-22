import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqSection } from '@/features/home/FaqSection';
import { FAQ_ITEMS } from '@/features/home/faq-data';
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
  title: 'DemandFlow Media | Signal-Qualified B2B Pipeline',
  description:
    'Find accounts already researching your category, map the buying group and get sales-accepted opportunities delivered to your team. Verified data.',
  path: '/',
  keywords: [
    'B2B demand generation services',
    'intent-based demand generation',
    'buying group marketing',
    'account-based marketing services',
    'sales accepted leads',
    'signal-based pipeline',
    'DemandFlow Media',
  ],
  ogImageAlt:
    'A map of target accounts lit up by buying signals, with the buying group highlighted inside one account',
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
            'DemandFlow Media is a B2B demand generation partner helping revenue teams find buyers while they are still deciding — signal-qualified pipeline, buying group marketing, and verified sales-accepted opportunities since 2020.',
          sameAs: ['https://www.linkedin.com', 'https://x.com'],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          url: siteUrl,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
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
