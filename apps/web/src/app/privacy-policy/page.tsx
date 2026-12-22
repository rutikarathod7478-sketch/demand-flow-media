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
    'How DemandFlow Media collects, uses, shares and protects personal information across our website, enquiry forms, email subscriptions, job applications and B2B services.',
  path: '/privacy-policy',
  keywords: [
    'DemandFlow Media Privacy Policy',
    'B2B Data Protection',
    'GDPR',
    'Candidate Privacy',
  ],
});

type PolicyBlock =
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'ul'; readonly items: readonly string[] }
  | { readonly type: 'sub'; readonly text: string };

interface PolicySection {
  readonly heading: string;
  readonly blocks: readonly PolicyBlock[];
}

const EMAIL_PATTERN = /([\w.+-]+@[\w-]+\.[\w.]+)/g;

function renderInline(text: string) {
  const parts = text.split(EMAIL_PATTERN);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`mailto:${part}`} className={styles.emailLink}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

const PRIVACY_SECTIONS: readonly PolicySection[] = [
  {
    heading: '1. Who we are and what this policy covers',
    blocks: [
      {
        type: 'p',
        text: 'DemandFlow Media ("DemandFlow Media", "we", "us") provides B2B demand generation services. This policy explains how we handle personal information when you visit our website, contact us, subscribe to our emails, apply for a job, or when we process business contact information as part of our services. Our legal entity is [legal entity name and registered address to be confirmed].',
      },
      {
        type: 'p',
        text: 'For most of the information described here, DemandFlow Media is the controller or the business responsible for it. When we process data on a client\u2019s behalf under a written agreement, the client decides how it is used and our agreement with the client applies.',
      },
    ],
  },
  {
    heading: '2. Information we collect',
    blocks: [
      { type: 'sub', text: 'Information you give us' },
      {
        type: 'ul',
        items: [
          'Contact details and messages you send through forms or by email, such as name, work email, company, job title, region and your message.',
          'Subscription details, such as your name and work email, when you ask for our articles.',
          'Job application details, such as your resume, work history and contact details, when you apply.',
        ],
      },
      { type: 'sub', text: 'Information collected automatically' },
      {
        type: 'ul',
        items: [
          'Device and usage data, such as IP address, browser type, pages viewed, referring page and approximate location.',
          'Cookie and similar technology data, as described in section 6.',
        ],
      },
      { type: 'sub', text: 'Business contact information used in our services' },
      {
        type: 'ul',
        items: [
          'Business contact details for professionals at target companies, such as name, job title, company, business email address, direct-dial or business phone number, role in a buying group, location, source and the date we last verified the record.',
          'Business activity signals, such as company-level research topics, hiring and funding news and technology changes. We use these signals to decide which companies may be in market.',
        ],
      },
      {
        type: 'p',
        text: 'Sources include public business information, details given by professionals themselves, our own first-party data infrastructure and our clients. We record the source of each record.',
      },
    ],
  },
  {
    heading: '3. How we use information',
    blocks: [
      {
        type: 'ul',
        items: [
          'To reply to enquiries, run Signal Audits and provide our services.',
          'To send articles and updates you asked for, and to contact business professionals about relevant services where the law allows it.',
          'To build, verify and maintain business contact records, and to deliver them to clients.',
          'To operate, secure and improve our website, and to measure how it is used.',
          'To review job applications and hire.',
          'To meet legal obligations, resolve disputes and enforce our agreements.',
        ],
      },
    ],
  },
  {
    heading: '4. Legal bases (EU, EEA and UK)',
    blocks: [
      {
        type: 'p',
        text: 'Where the GDPR or the UK GDPR applies, we rely on one of these bases.',
      },
      {
        type: 'ul',
        items: [
          'Consent, for example for non-essential cookies and email subscriptions. You can withdraw consent at any time.',
          'Contract, to take steps you ask for before entering an agreement and to perform it.',
          'Legitimate interests, to run and promote a B2B business, to keep records accurate, to contact professionals about relevant business services and to keep our website secure. We balance these interests against your rights, and you can object at any time.',
          'Legal obligation, where the law requires us to keep or share information.',
        ],
      },
    ],
  },
  {
    heading: '5. Business contact information and B2B marketing',
    blocks: [
      {
        type: 'p',
        text: 'Business professionals may be contacted by us or by our clients about services that are relevant to their role. We do this only where the law allows it, and we follow the consent and suppression rules for each market, including CAN-SPAM in the US, CASL in Canada and the ePrivacy rules in the EU and UK. Every marketing email includes a way to opt out. If you opt out or ask us to delete your details, we keep a minimal suppression record so we do not contact you again. You can ask where we obtained your details by writing to privacy@demandflowmedia.com.',
      },
    ],
  },
  {
    heading: '6. Cookies and similar technologies',
    blocks: [
      {
        type: 'p',
        text: 'We use cookies and similar tools for four purposes: essential site functions, preferences, analytics and marketing. Where the law requires it, we use non-essential cookies only after you agree in our cookie banner, and you can change your choice at any time from the cookie settings link in the footer. We honor the Global Privacy Control signal as an opt-out of sale or sharing where the law requires it. Editor note: list each cookie with its provider, purpose and duration in a cookie table once the tools are final.',
      },
    ],
  },
  {
    heading: '7. Who we share information with',
    blocks: [
      {
        type: 'ul',
        items: [
          'Service providers that help us run the website, email, analytics, forms, hosting and security, under contracts that limit how they use the data.',
          'Clients, when we deliver business contact information and signals as part of a service.',
          'Professional advisers, insurers and auditors.',
          'Authorities, courts and other parties, where the law requires it or to protect rights, safety and security.',
          'A buyer or successor, if we are involved in a merger, sale or reorganization.',
        ],
      },
      {
        type: 'p',
        text: 'We do not sell the personal information of website visitors. Some US state laws treat sharing business contact information with clients as a sale or sharing. Where that applies, you can opt out by writing to privacy@demandflowmedia.com.',
      },
    ],
  },
  {
    heading: '8. International transfers',
    blocks: [
      {
        type: 'p',
        text: 'We operate in the US and serve clients in the US, Canada, EMEA and APAC, so information may be processed in countries other than yours. Where the law requires it, we use approved safeguards such as the European Commission Standard Contractual Clauses, the UK International Data Transfer Addendum or an adequacy decision.',
      },
    ],
  },
  {
    heading: '9. How long we keep information',
    blocks: [
      {
        type: 'p',
        text: 'We keep information only as long as we need it for the purpose it was collected, to meet legal obligations and to resolve disputes. Business contact records are re-checked on a schedule and corrected or removed when they are out of date. Suppression records are kept so we can honor opt-outs. Editor note: add a retention period for each category once confirmed.',
      },
    ],
  },
  {
    heading: '10. Security',
    blocks: [
      {
        type: 'p',
        text: 'We use technical and organizational measures to protect information, including access controls, encryption in transit and checks on our service providers. No system is completely secure, so we also limit what we collect and who can see it.',
      },
    ],
  },
  {
    heading: '11. Your rights',
    blocks: [
      { type: 'sub', text: 'Everyone' },
      {
        type: 'p',
        text: 'You can ask us to confirm whether we hold information about you, to give you a copy, to correct it, to delete it or to stop using it for marketing. Write to privacy@demandflowmedia.com.',
      },
      { type: 'sub', text: 'EU, EEA and UK' },
      {
        type: 'p',
        text: 'You have the right to access, correct, delete, restrict or port your information, to object to processing based on legitimate interests or for direct marketing, and to withdraw consent. You can also complain to your local data protection authority. Our Data Protection Officer is at dpo@demandflowmedia.com.',
      },
      { type: 'sub', text: 'California and other US states' },
      {
        type: 'p',
        text: 'Depending on where you live, you may have the right to know what we collect and use, to delete or correct it, to opt out of the sale or sharing of personal information, to limit the use of sensitive information and to be free from discrimination for using these rights. You can use an authorized agent. We will verify your request and respond within the time the law requires.',
      },
      { type: 'sub', text: 'Canada' },
      {
        type: 'p',
        text: 'You can ask for access to your personal information, challenge its accuracy and withdraw consent, subject to legal limits. You can also write to the contacts below or to the Office of the Privacy Commissioner of Canada.',
      },
    ],
  },
  {
    heading: '12. Children',
    blocks: [
      {
        type: 'p',
        text: 'Our website and services are for business professionals and are not directed to children. We do not knowingly collect information from anyone under 16.',
      },
    ],
  },
  {
    heading: '13. Links to other sites',
    blocks: [
      {
        type: 'p',
        text: 'Our website may link to other sites. We do not control them, and their privacy practices are their own.',
      },
    ],
  },
  {
    heading: '14. Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this policy as our services or the law change. We will post the new version here with a new date, and we will tell you more directly where the changes are significant.',
      },
    ],
  },
  {
    heading: '15. Contact us',
    blocks: [
      {
        type: 'ul',
        items: [
          'Privacy requests and questions: privacy@demandflowmedia.com',
          'Data Protection Officer: dpo@demandflowmedia.com',
          'Legal notices: legal@demandflowmedia.com',
          'US office: [Street address, suite, city, state and ZIP code to be confirmed]',
        ],
      },
    ],
  },
];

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
              How DemandFlow Media handles personal information when you visit our
              website, contact us, subscribe to our emails, apply for a job, or when we
              process business contact information as part of our services.
            </p>
          </header>

          <div className={styles.sections}>
            {PRIVACY_SECTIONS.map((item) => (
              <section key={item.heading} className={styles.sectionCard}>
                <h2 className={styles.sectionTitle}>{item.heading}</h2>
                {item.blocks.map((block, i) => {
                  if (block.type === 'sub') {
                    return (
                      <h3 key={i} className={styles.subheading}>
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={i} className={styles.list}>
                        {block.items.map((li) => (
                          <li key={li} className={styles.listItem}>
                            {renderInline(li)}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i} className={styles.paragraph}>
                      {renderInline(block.text)}
                    </p>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
