import type { Metadata } from 'next';
import Image from 'next/image';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from '@/features/legal/LegalDocumentPage.module.css';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Learn how DemandFlow Media handles B2B business enquiry details, recruitment applications, resumes, and website data protection.',
  path: '/privacy-policy',
  keywords: [
    'DemandFlow Media Privacy Policy',
    'B2B Data Protection',
    'Candidate Privacy',
  ],
});

const PRIVACY_SECTIONS = [
  {
    heading: '1. Information Collected Through Business Enquiries & Careers',
    body: 'When you submit a B2B enquiry on our Contact Us page or apply for a role on our Careers portal, DemandFlow Media collects the contact details, company context, role preferences, and resume files you voluntarily provide for evaluation and response.',
  },
  {
    heading: '2. Purpose & Lawful Use of Information',
    body: 'Submitted details are used strictly to respond to B2B marketing and demand generation enquiries, evaluate candidate applications, maintain operational security logs, and meet applicable legal obligations.',
  },
  {
    heading: '3. Data Protection, Retention & Access Requests',
    body: 'We restrict database and application access by role, never expose credentials on public clients, and protect records in transit and at rest. Verified data access or deletion requests can be directed through our Contact Us channel.',
  },
] as const;

export default function PrivacyPolicyPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Privacy Policy | ${SITE_NAME}`,
          url: `${siteUrl}/privacy-policy`,
        }}
      />
      <Navbar />
      <main id="main-content" className={styles.legalPage}>
        <HomeIqaSectionBackdrop variant="waveA" priority testId="privacy-iqa-backdrop" />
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
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.lead}>
              How DemandFlow Media collects, protects, and uses information submitted
              across our B2B website, business enquiry forms, and candidate application
              portal.
            </p>
            <span className={styles.draftNotice}>
              Standard policy structure — replace with counsel-approved legal clauses
              &amp; effective date before production launch
            </span>
          </header>

          <div className={styles.sections}>
            {PRIVACY_SECTIONS.map((item) => (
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
