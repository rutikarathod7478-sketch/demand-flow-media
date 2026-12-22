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
    'The terms governing your use of the DemandFlow Media website, our content and intellectual property, client responsibilities, disclaimers and liability.',
  path: '/terms',
  keywords: ['DemandFlow Media Terms', 'Website Terms & Conditions', 'B2B Service Terms'],
});

type TermsBlock =
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'ul'; readonly items: readonly string[] };

interface TermsSection {
  readonly heading: string;
  readonly blocks: readonly TermsBlock[];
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

const TERMS_SECTIONS: readonly TermsSection[] = [
  {
    heading: '1. About these terms',
    blocks: [
      {
        type: 'p',
        text: 'These terms govern your use of the DemandFlow Media website. By using the site you agree to them. If you do not agree, please do not use the site. Our services are provided under a separate written agreement or order form, and those documents take priority over these terms for the services.',
      },
    ],
  },
  {
    heading: '2. Who may use the site',
    blocks: [
      {
        type: 'p',
        text: 'The site is intended for business use by people aged 18 or over.',
      },
    ],
  },
  {
    heading: '3. Using the site',
    blocks: [
      {
        type: 'ul',
        items: [
          'Use the site lawfully and in line with these terms.',
          'Do not try to gain unauthorized access, disrupt the site, introduce malicious code or scrape it at scale without our written permission.',
          'Do not use the site to collect information about our staff or other visitors, or to send unsolicited messages.',
          'Do not misrepresent who you are when you contact us.',
        ],
      },
    ],
  },
  {
    heading: '4. Our content and intellectual property',
    blocks: [
      {
        type: 'p',
        text: 'The site, its text, design, graphics, logos and trademarks belong to DemandFlow Media or its licensors and are protected by law. You may view and print pages for your own business use. You may not copy, republish or modify them without our written permission.',
      },
    ],
  },
  {
    heading: '5. Information on the site',
    blocks: [
      {
        type: 'p',
        text: 'We work to keep the site accurate, but it is for general information. Nothing on the site is an offer, a guarantee of results or professional advice. Figures and examples describe results for specific programs and may not be repeated for yours.',
      },
    ],
  },
  {
    heading: '6. Services and client responsibilities',
    blocks: [
      {
        type: 'p',
        text: 'Services are described in a written agreement. When clients use data, signals or opportunities we deliver, they are responsible for using them lawfully. This includes honoring opt-outs and suppression requests, and following CAN-SPAM, CASL, the GDPR, the UK GDPR, the ePrivacy rules and other laws that apply to their outreach in each market.',
      },
    ],
  },
  {
    heading: '7. Submissions and feedback',
    blocks: [
      {
        type: 'p',
        text: 'If you send us ideas or feedback, you allow us to use them without payment or obligation. Please do not send confidential information through the website forms. Personal information you send is handled under our Privacy Policy.',
      },
    ],
  },
  {
    heading: '8. Third-party links',
    blocks: [
      {
        type: 'p',
        text: 'The site may link to other websites. We do not control them and are not responsible for their content or practices.',
      },
    ],
  },
  {
    heading: '9. Disclaimers',
    blocks: [
      {
        type: 'p',
        text: 'The site is provided as it is and as available. To the extent the law allows, we give no warranty, express or implied, including about accuracy, fitness for a purpose or uninterrupted access.',
      },
    ],
  },
  {
    heading: '10. Limits on liability',
    blocks: [
      {
        type: 'p',
        text: 'To the extent the law allows, DemandFlow Media is not liable for indirect, incidental or consequential loss, or for loss of profit, revenue or data, arising from your use of the site. Nothing in these terms limits liability that cannot be limited by law. Editor note: counsel to confirm the limit for services in the client agreement.',
      },
    ],
  },
  {
    heading: '11. Indemnity',
    blocks: [
      {
        type: 'p',
        text: 'To the extent the law allows, you agree to cover the reasonable losses we suffer because of your breach of these terms or your unlawful use of the site.',
      },
    ],
  },
  {
    heading: '12. Suspension and termination',
    blocks: [
      {
        type: 'p',
        text: 'We may restrict or end access to the site if you break these terms or if we need to protect the site or other users.',
      },
    ],
  },
  {
    heading: '13. Governing law and disputes',
    blocks: [
      {
        type: 'p',
        text: 'These terms are governed by the laws of [state or country to be confirmed by counsel]. Disputes will be handled in the courts of [location to be confirmed by counsel], unless the law requires otherwise.',
      },
    ],
  },
  {
    heading: '14. Changes to these terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these terms. The version on this page, with its date, is the current one. Using the site after a change means you accept it.',
      },
    ],
  },
  {
    heading: '15. Contact',
    blocks: [
      {
        type: 'ul',
        items: [
          'Legal notices: legal@demandflowmedia.com',
          'General enquiries: info@demandflowmedia.com',
          'Privacy requests: privacy@demandflowmedia.com',
          'US office: [Street address, suite, city, state and ZIP code to be confirmed]',
        ],
      },
    ],
  },
];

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
              The terms governing your use of the DemandFlow Media website, our content
              and intellectual property, client responsibilities, disclaimers and
              liability.
            </p>
          </header>

          <div className={styles.sections}>
            {TERMS_SECTIONS.map((item) => (
              <section key={item.heading} className={styles.sectionCard}>
                <h2 className={styles.sectionTitle}>{item.heading}</h2>
                {item.blocks.map((block, i) =>
                  block.type === 'ul' ? (
                    <ul key={i} className={styles.list}>
                      {block.items.map((li) => (
                        <li key={li} className={styles.listItem}>
                          {renderInline(li)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} className={styles.paragraph}>
                      {renderInline(block.text)}
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
