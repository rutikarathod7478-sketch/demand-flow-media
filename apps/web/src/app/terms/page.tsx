import type { Metadata } from 'next';
import Image from 'next/image';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from '@/features/legal/LegalDocumentPage.module.css';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Review the Terms & Conditions governing the use of the DemandFlow Media website, B2B resources, enquiry forms, and career application portal.',
  path: '/terms',
  keywords: ['DemandFlow Media Terms', 'Website Terms & Conditions', 'B2B Service Terms'],
});

const TERMS_SECTIONS = [
  {
    heading: '1. Website Use & B2B Informational Content',
    body: 'Content published across the DemandFlow Media website — including service descriptions, editorial insights, and interactive guides — is provided for informational B2B evaluation and does not create a binding commercial engagement without a signed statement of work.',
  },
  {
    heading: '2. Acceptable Conduct & Submission Integrity',
    body: 'Visitors using the Contact Us enquiry form or Careers portal agree to submit accurate business or candidate information and refrain from automated abuse, unauthorized scraping, or interfering with service availability.',
  },
  {
    heading: '3. Intellectual Property & Brand Assets',
    body: 'All DemandFlow Media trademarks, logos, visual assets, and original editorial materials remain the property of DemandFlow Media and may not be redistributed or misrepresented without written permission.',
  },
] as const;

export default function TermsPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Terms & Conditions | ${SITE_NAME}`,
          url: `${siteUrl}/terms`,
        }}
      />
      <Navbar />
      <main id="main-content" className={styles.legalPage}>
        <HomeIqaSectionBackdrop variant="waveB" priority testId="terms-iqa-backdrop" />
        <div className={styles.inner}>
          <header className={styles.headerCard}>
            <div className={styles.brandRow}>
              <Image
                src="/images/brand/demandflow-logo.svg"
                alt="DemandFlow Media logo"
                width={20}
                height={20}
              />
              <span>DemandFlow Media Legal</span>
            </div>
            <h1 className={styles.title}>Terms &amp; Conditions</h1>
            <p className={styles.lead}>
              Guidelines governing access to the DemandFlow Media website, B2B editorial
              resources, contact channels, and recruitment application features.
            </p>
            <span className={styles.draftNotice}>
              Standard terms structure — replace with counsel-approved commercial terms
              &amp; governing law before production launch
            </span>
          </header>

          <div className={styles.sections}>
            {TERMS_SECTIONS.map((item) => (
              <section key={item.heading} className={styles.sectionCard}>
                <h2 className={styles.sectionTitle}>{item.heading}</h2>
                <p className={styles.paragraph}>{item.body}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
