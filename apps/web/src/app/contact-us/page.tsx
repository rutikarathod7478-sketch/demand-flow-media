import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactExperience } from '@/features/contact/ContactExperience';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Let's Start a Conversation",
  description:
    'Contact DemandFlow Media for a Signal Audit, Intent-Qualified Accounts (IQAs), Buying Group Marketing, programmatic ABM, PQL capture, and SAL pipeline delivery.',
  path: '/contact-us',
  keywords: [
    'Contact DemandFlow Media',
    'Request Signal Audit',
    'Buying Group Marketing Contact',
    'B2B Signal-Qualified Pipeline',
  ],
});

export default function ContactUsPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact Us | ${SITE_NAME}`,
          url: `${siteUrl}/contact-us`,
          description:
            'Connect with DemandFlow Media to submit B2B campaign enquiries or schedule a strategic demand generation consultation.',
          mainEntity: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: `${siteUrl}/images/brand/demandflow-logo.svg`,
          },
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display the Contact Us page.">
          <ContactExperience />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
