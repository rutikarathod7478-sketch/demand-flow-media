import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { CONTACT_FAQ_ITEMS } from '@/features/contact/contact.data';
import { ContactExperience } from '@/features/contact/ContactExperience';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact DemandFlow Media | Request a Signal Audit',
  description:
    'Talk to our sales team or request a Signal Audit. Find the right DemandFlow Media contact for sales, careers, privacy and legal questions.',
  path: '/contact-us',
  keywords: [
    'contact B2B demand generation company',
    'request a signal audit',
    'talk to B2B demand generation team',
    'B2B demand generation quote',
  ],
});

const CONTACT_POINTS = [
  {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'sales@demandflowmedia.com',
  },
  {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'info@demandflowmedia.com',
  },
  {
    '@type': 'ContactPoint',
    contactType: 'human resources',
    email: 'hr@demandflowmedia.com',
  },
  {
    '@type': 'ContactPoint',
    contactType: 'privacy',
    email: 'privacy@demandflowmedia.com',
  },
] as const;

export default function ContactUsPage() {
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
          contactPoint: [...CONTACT_POINTS],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact Us | ${SITE_NAME}`,
          url: `${siteUrl}/contact-us`,
          description:
            'Talk to our sales team or request a Signal Audit. Find the right DemandFlow Media contact for sales, careers, privacy and legal questions.',
          mainEntity: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: siteUrl,
            contactPoint: [...CONTACT_POINTS],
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
              name: 'Contact Us',
              item: `${siteUrl}/contact-us`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CONTACT_FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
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
