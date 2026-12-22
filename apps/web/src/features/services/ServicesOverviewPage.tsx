'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import homeFaqStyles from '@/features/home/FaqSection.module.css';
import {
  CLIENT_SEGMENTS,
  SERVICE_CATALOG_GROUPS,
  SERVICE_FIT_STEPS,
  SERVICES_FAQ_ITEMS,
  SERVICES_TESTIMONIALS,
  SIGNAL_FIRST_POINTS,
} from './services.data';
import styles from './ServicesOverviewPage.module.css';

export { DEMANDFLOW_SERVICES, type ServiceOfferingDetail } from './services.data';

const PROOF_POINTS = [
  '99.8% contact verification rate',
  '100% ICP-calibrated targeting',
  '$18M+ verified pipeline delivered',
  'Serving enterprise clients since 2020',
] as const;

const WAVE_VARIANTS = ['waveA', 'waveB', 'waveC'] as const;

/** Legacy footer/homepage anchor targets mapped onto the service catalog. */
const GROUP_ANCHOR_IDS: Record<string, string> = {
  'pipeline-services': 'b2b-lead-generation',
  programs: 'content-syndication',
};

const SERVICE_ANCHOR_IDS: Record<string, string> = {
  'buying-group-marketing-programmatic-abm': 'abm',
  'signal-triggered-nurture': 'lead-nurturing',
  'signal-triggered-email-outreach': 'email-marketing',
};

const GROUP_LAYOUTS = ['rows', 'cards', 'pills'] as const;

function SectionShell({
  children,
  testId,
  variantIndex = 0,
  className,
  id,
}: {
  children: React.ReactNode;
  testId: string;
  variantIndex?: number;
  className?: string;
  id?: string;
}) {
  const variant = WAVE_VARIANTS[variantIndex % WAVE_VARIANTS.length]!;
  return (
    <section id={id} className={className} data-testid={testId}>
      <HomeIqaSectionBackdrop
        variant={variant}
        flipX={variantIndex % 2 === 1}
        testId={`${testId}-backdrop`}
      />
      <div className={styles.container}>{children}</div>
    </section>
  );
}

function LearnMoreLink({ slug }: { slug: string }) {
  return (
    <Link href={`/services/${slug}`} className={styles.learnMore}>
      Learn more
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 12H19M13 6L19 12L13 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}

export function ServicesOverviewPage() {
  const [openFaqId, setOpenFaqId] = useState<number>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.pageWrapper} data-testid="services-scroll-3d-page">
        {/* ============ HERO ============ */}
        <header
          className={styles.heroHeader}
          aria-labelledby="services-hero-heading"
          data-testid="services-hero-section"
          id="demand-generation"
        >
          <HomeIqaSectionBackdrop variant="waveA" priority testId="services-iqa-backdrop-hero" />
          <div className={styles.heroInner}>
            <motion.div
              className={styles.heroCopy}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <span className={styles.brandBadge}>
                <Image
                  src="/images/brand/demandflow-logo.svg"
                  alt="DemandFlow Media logo"
                  width={20}
                  height={20}
                />
                <span>DemandFlow Media · Pipeline Services</span>
              </span>

              <h1 id="services-hero-heading" className={styles.heroTitle}>
                Pipeline services built on{' '}
                <span className={styles.heroTitleAccent}>signals,</span>
                <br />
                not form fills
              </h1>

              <p className={styles.heroSubtitle}>
                Twelve services in three groups. Find the accounts in market,
                reach everyone in the buying group, and hand sales opportunities
                they have already agreed to work. We have served enterprise and
                SMB revenue teams since 2020.
              </p>

              <div className={styles.heroCtas}>
                <Link href="/contact-us" className={styles.heroPrimaryCta}>
                  Request a Signal Audit
                </Link>
                <a
                  href="mailto:sales@demandflowmedia.com"
                  className={styles.heroSecondaryCta}
                >
                  Talk to Our Sales Team
                </a>
              </div>
            </motion.div>

            <motion.ul
              className={styles.proofStrip}
              aria-label="Proof points"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            >
              {PROOF_POINTS.map((point, idx) => (
                <li key={point} className={styles.proofItem}>
                  <span className={styles.proofIndex}>0{idx + 1}</span>
                  <span className={styles.proofText}>{point}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </header>

        {/* ============ WHY SIGNAL-FIRST ============ */}
        <SectionShell testId="services-why-section" variantIndex={1} className={styles.contentSection}>
          <div className={styles.sectionHeaderSplit}>
            <motion.div
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
            >
              <p className={styles.sectionKicker}>The shift</p>
              <h2 className={styles.sectionTitle}>
                Why a signal-first approach
              </h2>
            </motion.div>
            <motion.p
              className={styles.sectionLeadWide}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              Most demand generation programs report on form fills and then ask
              sales to chase them. Buyers do their research long before they
              raise a hand, and they do it as a committee. Our services start
              from that reality.
            </motion.p>
          </div>

          <div className={styles.shiftList}>
            {SIGNAL_FIRST_POINTS.map((point, idx) => (
              <motion.div
                key={point.title}
                className={styles.shiftRow}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <span className={styles.shiftNumber} aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className={styles.shiftBody}>
                  <h3 className={styles.shiftTitle}>{point.title}</h3>
                  <p className={styles.shiftCopy}>{point.copy}</p>
                </div>
                <span className={styles.shiftRule} aria-hidden="true" />
              </motion.div>
            ))}
          </div>
        </SectionShell>

        {/* ============ THREE SERVICE GROUPS ============ */}
        {SERVICE_CATALOG_GROUPS.map((group, groupIdx) => {
          const layout = GROUP_LAYOUTS[groupIdx % GROUP_LAYOUTS.length]!;
          return (
            <SectionShell
              key={group.id}
              testId={`services-group-${group.id}`}
              id={GROUP_ANCHOR_IDS[group.id]}
              variantIndex={groupIdx + 2}
              className={styles.contentSection}
            >
              <motion.div
                className={styles.sectionHeader}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
              >
                <p className={styles.sectionKicker}>{group.kicker}</p>
                <h2 className={styles.sectionTitle}>{group.title}</h2>
                <p className={styles.sectionLead}>{group.description}</p>
              </motion.div>

              {layout === 'rows' ? (
                <div className={styles.serviceRows}>
                  {group.services.map((service, idx) => (
                    <motion.div
                      key={service.slug}
                      id={SERVICE_ANCHOR_IDS[service.slug]}
                      className={styles.serviceRow}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <span className={styles.serviceRowIndex}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className={styles.serviceRowBody}>
                        <h3 className={styles.serviceTitle}>{service.title}</h3>
                        <p className={styles.serviceDesc}>{service.description}</p>
                      </div>
                      <LearnMoreLink slug={service.slug} />
                    </motion.div>
                  ))}
                </div>
              ) : null}

              {layout === 'cards' ? (
                <div className={styles.serviceGrid}>
                  {group.services.map((service, idx) => (
                    <motion.article
                      key={service.slug}
                      id={SERVICE_ANCHOR_IDS[service.slug]}
                      className={styles.programCard}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <span className={styles.programCardBar} aria-hidden="true" />
                      <h3 className={styles.serviceTitle}>{service.title}</h3>
                      <p className={styles.serviceDesc}>{service.description}</p>
                      <LearnMoreLink slug={service.slug} />
                    </motion.article>
                  ))}
                </div>
              ) : null}

              {layout === 'pills' ? (
                <div className={styles.pillGrid}>
                  {group.services.map((service, idx) => (
                    <motion.article
                      key={service.slug}
                      id={SERVICE_ANCHOR_IDS[service.slug]}
                      className={styles.pillCard}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <span className={styles.pillDot} aria-hidden="true" />
                      <h3 className={styles.serviceTitle}>{service.title}</h3>
                      <p className={styles.serviceDesc}>{service.description}</p>
                      <LearnMoreLink slug={service.slug} />
                    </motion.article>
                  ))}
                </div>
              ) : null}
            </SectionShell>
          );
        })}

        {/* ============ HOW SERVICES FIT TOGETHER ============ */}
        <SectionShell testId="services-fit-section" variantIndex={1} className={styles.contentSection}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
          >
            <p className={styles.sectionKicker}>How the services fit together</p>
            <h2 className={styles.sectionTitle}>
              How the services fit together
            </h2>
            <p className={styles.sectionLead}>
              Most clients do not buy all twelve. They start where the gap is
              biggest and add from there.
            </p>
          </motion.div>

          <div className={styles.stepper}>
            {SERVICE_FIT_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                className={styles.stepperStep}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
              >
                <div className={styles.stepperNode}>
                  <span className={styles.stepperLabel}>{step.step}</span>
                  {idx < SERVICE_FIT_STEPS.length - 1 ? (
                    <span className={styles.stepperConnector} aria-hidden="true" />
                  ) : null}
                </div>
                <p className={styles.stepperCopy}>{step.copy}</p>
              </motion.div>
            ))}
          </div>
        </SectionShell>

        {/* ============ ENTERPRISE & SMB ============ */}
        <SectionShell testId="services-segments-section" variantIndex={2} className={styles.contentSection}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
          >
            <p className={styles.sectionKicker}>Built for enterprise and SMB teams</p>
            <h2 className={styles.sectionTitle}>
              Built for enterprise and SMB teams
            </h2>
          </motion.div>

          <div className={styles.segmentGrid}>
            {CLIENT_SEGMENTS.map((segment, idx) => (
              <motion.article
                key={segment.title}
                className={`${styles.segmentCard} ${
                  idx === 0 ? styles.segmentCardEnterprise : styles.segmentCardSmb
                }`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
              >
                <span className={styles.segmentTag}>
                  {idx === 0 ? 'Enterprise' : 'SMB'}
                </span>
                <h3 className={styles.segmentTitle}>{segment.title}</h3>
                <p className={styles.segmentCopy}>{segment.copy}</p>
              </motion.article>
            ))}
          </div>
        </SectionShell>

        {/* ============ TESTIMONIALS ============ */}
        <SectionShell testId="services-testimonials-section" variantIndex={0} className={styles.contentSection}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
          >
            <p className={styles.sectionKicker}>What clients say</p>
            <h2 className={styles.sectionTitle}>What clients say</h2>
          </motion.div>

          <div className={styles.quoteGrid}>
            {SERVICES_TESTIMONIALS.map((item, idx) => (
              <motion.figure
                key={item.attribution}
                className={`${styles.quoteCard} ${
                  idx === 0 ? styles.quoteCardFeature : ''
                }`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
              >
                <span className={styles.quoteMark} aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className={styles.testimonialQuote}>
                  {item.quote}
                </blockquote>
                <figcaption className={styles.testimonialAttribution}>
                  {item.attribution}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </SectionShell>

        {/* ============ CTA ============ */}
        <section
          className={styles.bottomCtaSection}
          aria-labelledby="services-bottom-cta-heading"
          data-testid="services-bottom-cta"
        >
          <HomeIqaSectionBackdrop variant="waveC" flipX testId="services-iqa-backdrop-cta" />
          <div className={styles.bottomCtaInner}>
            <div className={styles.bottomCtaEditorialRow}>
              <div className={styles.bottomCtaHeadlineCol}>
                <h2 id="services-bottom-cta-heading" className={styles.bottomCtaTitle}>
                  <span className={styles.bottomCtaHeadingLine}>
                    Request a{' '}
                  </span>
                  <span className={styles.bottomCtaHeadingHighlight}>
                    Signal Audit
                  </span>
                </h2>
                <p className={styles.bottomCtaCopy}>
                  Tell us who you sell to. We will map the intent signals across
                  your target accounts, identify your first 50 IQAs and show
                  you what signal-qualified pipeline looks like before you
                  commit to a retainer. Prefer to talk first? Email{' '}
                  <a
                    href="mailto:sales@demandflowmedia.com"
                    style={{
                      color: 'var(--df-brand-blue)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '2px',
                      cursor: 'pointer',
                      fontWeight: 500,
                    }}
                  >
                    sales@demandflowmedia.com
                  </a>
                  .
                </p>
              </div>

              <div className={styles.bottomCtaActionCol}>
                <Link href="/contact-us" className={styles.signalAuditBtn}>
                  <span className={styles.btnCurtainClip} aria-hidden="true">
                    <span className={styles.btnCurtain} />
                  </span>
                  <span className={styles.btnMainLabel}>Request a Signal Audit</span>
                  <span className={styles.btnDivider} aria-hidden="true" />
                  <span className={styles.btnArrowBox} aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={styles.ctaArrow}
                    >
                      <path
                        d="M7 17L17 7M9 7H17V15"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section
          className={homeFaqStyles.faqSection}
          aria-labelledby="services-faq-heading"
          data-testid="services-faq-section"
        >
          <HomeIqaSectionBackdrop variant="waveA" testId="services-faq-section-backdrop" />
          <div className={homeFaqStyles.inner}>
            <div className={homeFaqStyles.introCol}>
              <p className={homeFaqStyles.kicker}>FAQ</p>
              <h2 id="services-faq-heading" className={homeFaqStyles.heading}>
                Frequently asked questions
              </h2>
              <p className={homeFaqStyles.subtext}>
                Quick answers on how our signal-first programs work. For anything
                specific to your pipeline, talk to our team directly.
              </p>
              <Link href="/contact-us" className={homeFaqStyles.contactCta}>
                <span>Talk to Our Sales Team</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            <div className={homeFaqStyles.accordionList}>
              {SERVICES_FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqId === idx;
                return (
                  <div
                    key={item.question}
                    className={`${homeFaqStyles.faqItem} ${
                      isOpen ? homeFaqStyles.faqItemOpen : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      className={homeFaqStyles.faqTrigger}
                      onClick={() => setOpenFaqId(isOpen ? -1 : idx)}
                    >
                      <span className={homeFaqStyles.faqQuestion}>{item.question}</span>
                      <span className={homeFaqStyles.faqPlus} aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 5V19M5 12H19"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                    {isOpen ? (
                      <motion.div
                        className={homeFaqStyles.faqPanel}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className={homeFaqStyles.faqAnswer}>{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
