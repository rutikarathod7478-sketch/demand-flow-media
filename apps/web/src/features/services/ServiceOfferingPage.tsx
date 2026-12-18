'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { AbmSchoolScene } from './AbmSchoolScene';
import { AbxReefPathsScene } from './AbxReefPathsScene';
import { CrmAquariumScene } from './CrmAquariumScene';
import { DataVerificationScene } from './DataVerificationScene';
import { EmailBottlesScene } from './EmailBottlesScene';
import { FullFunnelDepthScene } from './FullFunnelDepthScene';
import { IqaSonarScene } from './IqaSonarScene';
import { PqlReefScene } from './PqlReefScene';
import { SalHandoffScene } from './SalHandoffScene';
import { SboSignalScene } from './SboSignalScene';
import { SignalTideScene } from './SignalTideScene';
import { WebinarLanternScene } from './WebinarLanternScene';
import type { ServiceOfferingPageConfig } from './service-pages.data';
import styles from './ServiceOfferingPage.module.css';

export interface ServiceOfferingPageProps {
  offering: ServiceOfferingPageConfig;
}

const FADE_UP = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 as const },
  transition: { duration: 0.35 },
};

/**
 * Shared enterprise detail page template for all 12 DemandFlow Media offerings across
 * Pipeline, Programs, and Channels & Data, enforcing the exact section sequence:
 * Hero -> The Problem -> What We Do -> What We Get -> The Result -> How We Measure -> Proof -> CTA -> FAQ
 * (followed cleanly by Site Footer in the route page).
 */
export function ServiceOfferingPage({ offering }: ServiceOfferingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.pageWrapper} data-testid={`service-detail-${offering.slug}`}>
        {/* 1. HERO */}
        <section
          id="hero"
          className={styles.heroSection}
          aria-labelledby="service-hero-heading"
          data-testid="service-section-hero"
        >
          <HomeIqaSectionBackdrop variant="waveA" priority testId="service-iqa-backdrop-hero" />
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <motion.div className={styles.heroCopy} {...FADE_UP}>
                <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
                  <Link href="/services" className={styles.breadcrumbLink}>
                    Services
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span>{offering.group}</span>
                  <span aria-hidden="true">/</span>
                  <span className={styles.breadcrumbCurrent}>{offering.shortName}</span>
                </nav>

                {offering.hero.eyebrow && (
                  <span className={styles.eyebrowPill}>{offering.hero.eyebrow}</span>
                )}

                <h1 id="service-hero-heading" className={styles.heroTitle}>
                  {offering.hero.title}{' '}
                  <span className={styles.heroHighlight}>{offering.hero.highlight}</span>
                </h1>

                <p className={styles.heroSubtitle}>{offering.hero.subtitle}</p>

                <div className={styles.heroActions}>
                  <Link href="/contact-us" className={styles.primaryBtn}>
                    {offering.hero.primaryCtaLabel ??
                      `Discuss ${offering.shortName} Program`}{' '}
                    &rarr;
                  </Link>
                  <a
                    href={offering.hero.secondaryCtaHref ?? '#what-we-do'}
                    className={styles.secondaryBtn}
                  >
                    {offering.hero.secondaryCtaLabel ?? 'How It Works'}
                  </a>
                </div>

                {offering.hero.proofPoints && offering.hero.proofPoints.length > 0 && (
                  <ul
                    className={styles.heroProofList}
                    aria-label="Key Proof Points"
                    data-testid="service-hero-proof-points"
                  >
                    {offering.hero.proofPoints.map((point) => (
                      <li key={point.label} className={styles.heroProofItem}>
                        <strong className={styles.heroProofValue}>{point.value}</strong>
                        <span className={styles.heroProofLabel}>{point.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>

              {offering.hero.heroScene === 'iqa-sonar' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <IqaSonarScene />
                </motion.div>
              ) : offering.hero.heroScene === 'pql-reef' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <PqlReefScene />
                </motion.div>
              ) : offering.hero.heroScene === 'sbo-signal' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <SboSignalScene />
                </motion.div>
              ) : offering.hero.heroScene === 'sal-handoff' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <SalHandoffScene />
                </motion.div>
              ) : offering.hero.heroScene === 'abm-school' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <AbmSchoolScene />
                </motion.div>
              ) : offering.hero.heroScene === 'full-funnel-depth' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <FullFunnelDepthScene />
                </motion.div>
              ) : offering.hero.heroScene === 'abx-reef-paths' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <AbxReefPathsScene />
                </motion.div>
              ) : offering.hero.heroScene === 'signal-tide' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <SignalTideScene />
                </motion.div>
              ) : offering.hero.heroScene === 'data-verification' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <DataVerificationScene />
                </motion.div>
              ) : offering.hero.heroScene === 'email-bottles' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <EmailBottlesScene />
                </motion.div>
              ) : offering.hero.heroScene === 'webinar-lantern' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <WebinarLanternScene />
                </motion.div>
              ) : offering.hero.heroScene === 'crm-aquarium' ? (
                <motion.div className={styles.heroSceneCol} {...FADE_UP}>
                  <CrmAquariumScene />
                </motion.div>
              ) : (
                <motion.aside
                  className={styles.heroSnapshotCard}
                  aria-label={`${offering.shortName} Benchmark Snapshot`}
                  {...FADE_UP}
                >
                  <span className={styles.snapshotGroupTag}>{offering.group}</span>
                  <strong className={styles.snapshotValue}>
                    {offering.hero.snapshotMetric.value}
                  </strong>
                  <span className={styles.snapshotLabel}>
                    {offering.hero.snapshotMetric.label}
                  </span>
                  <p className={styles.snapshotNote}>
                    {offering.hero.snapshotMetric.note}
                  </p>
                </motion.aside>
              )}
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section
          id="the-problem"
          className={styles.problemSection}
          aria-labelledby={
            offering.problem.heading ? 'service-problem-heading' : undefined
          }
          aria-label={!offering.problem.heading ? offering.problem.kicker : undefined}
          data-testid="service-section-the-problem"
        >
          <HomeIqaSectionBackdrop variant="waveB" flipX testId="service-iqa-backdrop-problem" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.problem.kicker}</span>
              {offering.problem.heading && (
                <h2 id="service-problem-heading" className={styles.sectionHeading}>
                  {offering.problem.heading}
                </h2>
              )}
              {offering.problem.lead && (
                <p className={styles.sectionLead}>{offering.problem.lead}</p>
              )}
            </motion.div>

            <div
              className={
                offering.problem.painPoints.length === 5
                  ? styles.fiveStepsGrid
                  : offering.problem.painPoints.length === 4
                    ? styles.fourCardGrid
                    : styles.threeCardGrid
              }
            >
              {offering.problem.painPoints.map((point, idx) => (
                <motion.article
                  key={point.title || point.detail}
                  className={styles.problemCard}
                  {...FADE_UP}
                >
                  <span className={styles.problemIndex}>0{idx + 1}</span>
                  {point.title && <h3 className={styles.cardHeading}>{point.title}</h3>}
                  <p className={styles.cardBody}>{point.detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO */}
        <section
          id="what-we-do"
          className={styles.whatWeDoSection}
          aria-labelledby={
            offering.whatWeDo.heading ? 'service-whatwedo-heading' : undefined
          }
          aria-label={!offering.whatWeDo.heading ? offering.whatWeDo.kicker : undefined}
          data-testid="service-section-what-we-do"
        >
          <HomeIqaSectionBackdrop variant="waveC" testId="service-iqa-backdrop-whatwedo" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.whatWeDo.kicker}</span>
              {offering.whatWeDo.heading && (
                <h2 id="service-whatwedo-heading" className={styles.sectionHeading}>
                  {offering.whatWeDo.heading}
                </h2>
              )}
              {offering.whatWeDo.intro && (
                <p className={styles.sectionLead}>{offering.whatWeDo.intro}</p>
              )}
            </motion.div>

            <div
              className={
                offering.whatWeDo.steps.length === 5
                  ? styles.fiveStepsGrid
                  : styles.stepsGrid
              }
            >
              {offering.whatWeDo.steps.map((step) => (
                <motion.article
                  key={step.number}
                  className={styles.stepCard}
                  {...FADE_UP}
                >
                  <span className={styles.stepBadge}>{step.number}</span>
                  <h3 className={styles.cardHeading}>{step.title}</h3>
                  <p className={styles.cardBody}>{step.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHAT WE GET */}
        <section
          id="what-we-get"
          className={styles.whatWeGetSection}
          aria-labelledby={
            offering.whatWeGet.heading ? 'service-whatweget-heading' : undefined
          }
          aria-label={!offering.whatWeGet.heading ? offering.whatWeGet.kicker : undefined}
          data-testid="service-section-what-we-get"
        >
          <HomeIqaSectionBackdrop variant="waveA" flipX testId="service-iqa-backdrop-whatweget" />
          <div className={styles.container}>
            <div className={styles.splitFeatureGrid}>
              <motion.div {...FADE_UP}>
                <span className={styles.sectionKicker}>{offering.whatWeGet.kicker}</span>
                {offering.whatWeGet.heading && (
                  <h2 id="service-whatweget-heading" className={styles.sectionHeading}>
                    {offering.whatWeGet.heading}
                  </h2>
                )}
                {offering.whatWeGet.intro && (
                  <p className={styles.sectionLead}>{offering.whatWeGet.intro}</p>
                )}

                <ul className={styles.deliverablesList}>
                  {offering.whatWeGet.deliverables.map((item) => (
                    <li key={item.title} className={styles.deliverableItem}>
                      <span className={styles.deliverableCheck} aria-hidden="true">
                        ✓
                      </span>
                      <div>
                        <strong className={styles.deliverableTitle}>{item.title}</strong>
                        {item.spec && (
                          <p className={styles.deliverableSpec}>{item.spec}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {offering.whatWeGet.payloadPreview.fields.length > 0 && (
                <motion.aside
                  className={styles.payloadCard}
                  aria-label={offering.whatWeGet.payloadPreview.label}
                  {...FADE_UP}
                >
                  <div className={styles.payloadHeader}>
                    <span className={styles.payloadDot} aria-hidden="true" />
                    <span className={styles.payloadTitle}>
                      {offering.whatWeGet.payloadPreview.label}
                    </span>
                  </div>
                  <dl className={styles.payloadList}>
                    {offering.whatWeGet.payloadPreview.fields.map((field) => (
                      <div key={field.key} className={styles.payloadRow}>
                        <dt className={styles.payloadKey}>{field.key}</dt>
                        <dd className={styles.payloadVal}>{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.aside>
              )}
            </div>
          </div>
        </section>

        {/* 5. THE RESULT */}
        <section
          id="the-result"
          className={styles.resultSection}
          aria-labelledby={offering.result.heading ? 'service-result-heading' : undefined}
          aria-label={!offering.result.heading ? offering.result.kicker : undefined}
          data-testid="service-section-the-result"
        >
          <HomeIqaSectionBackdrop variant="waveB" testId="service-iqa-backdrop-result" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.result.kicker}</span>
              {offering.result.heading && (
                <h2 id="service-result-heading" className={styles.sectionHeading}>
                  {offering.result.heading}
                </h2>
              )}
              {offering.result.summary && (
                <p className={styles.sectionLead}>{offering.result.summary}</p>
              )}
            </motion.div>

            {offering.result.outcomeBullets &&
              offering.result.outcomeBullets.length > 0 && (
                <ul className={styles.outcomeChecklist}>
                  {offering.result.outcomeBullets.map((line) => (
                    <li key={line} className={styles.outcomeChecklistItem}>
                      <span className={styles.deliverableCheck} aria-hidden="true">
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

            {offering.result.stats.length > 0 && (
              <div className={styles.threeCardGrid}>
                {offering.result.stats.map((stat) => (
                  <motion.article
                    key={stat.label}
                    className={styles.resultStatCard}
                    {...FADE_UP}
                  >
                    <strong className={styles.resultStatValue}>{stat.value}</strong>
                    <span className={styles.resultStatLabel}>{stat.label}</span>
                    <p className={styles.cardBody}>{stat.context}</p>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 6. HOW WE MEASURE */}
        <section
          id="how-we-measure"
          className={styles.measureSection}
          aria-labelledby={
            offering.howWeMeasure.heading ? 'service-measure-heading' : undefined
          }
          aria-label={
            !offering.howWeMeasure.heading ? offering.howWeMeasure.kicker : undefined
          }
          data-testid="service-section-how-we-measure"
        >
          <HomeIqaSectionBackdrop variant="waveC" flipX testId="service-iqa-backdrop-measure" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.howWeMeasure.kicker}</span>
              {offering.howWeMeasure.heading && (
                <h2 id="service-measure-heading" className={styles.sectionHeading}>
                  {offering.howWeMeasure.heading}
                </h2>
              )}
              {offering.howWeMeasure.intro && (
                <p className={styles.sectionLead}>{offering.howWeMeasure.intro}</p>
              )}
            </motion.div>

            {offering.howWeMeasure.metrics.length > 0 && (
              <div className={styles.threeCardGrid}>
                {offering.howWeMeasure.metrics.map((row) => (
                  <motion.article
                    key={row.metric}
                    className={styles.measureCard}
                    {...FADE_UP}
                  >
                    <div className={styles.measureTop}>
                      <span className={styles.measureCadence}>{row.cadence}</span>
                      <span className={styles.measureBenchmark}>{row.benchmark}</span>
                    </div>
                    <h3 className={styles.cardHeading}>{row.metric}</h3>
                    <p className={styles.cardBody}>{row.meaning}</p>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 7. PROOF (TESTIMONIALS) */}
        <section
          id="proof"
          className={styles.proofSection}
          aria-labelledby={offering.proof.heading ? 'service-proof-heading' : undefined}
          aria-label={!offering.proof.heading ? offering.proof.kicker : undefined}
          data-testid="service-section-proof"
        >
          <HomeIqaSectionBackdrop variant="waveA" testId="service-iqa-backdrop-proof" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.proof.kicker}</span>
              {offering.proof.heading && (
                <h2 id="service-proof-heading" className={styles.sectionHeading}>
                  {offering.proof.heading}
                </h2>
              )}
              {offering.proof.note && (
                <p className={styles.proofDisclaimer}>{offering.proof.note}</p>
              )}
            </motion.div>

            {offering.proof.testimonials.length > 0 && (
              <div
                className={
                  offering.proof.testimonials.length === 1
                    ? styles.proofGridSingle
                    : styles.proofGrid
                }
              >
                {offering.proof.testimonials.map((item) => (
                  <motion.blockquote
                    key={item.author}
                    className={styles.proofCard}
                    {...FADE_UP}
                  >
                    {item.outcome && (
                      <span className={styles.proofOutcomeTag}>{item.outcome}</span>
                    )}
                    <p className={styles.proofQuote}>“{item.quote}”</p>
                    <footer className={styles.proofFooter}>
                      <strong className={styles.proofAuthor}>{item.author}</strong>
                      <span className={styles.proofMeta}>
                        {item.company ? `${item.role} · ${item.company}` : item.role}
                      </span>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. CTA */}
        <section
          id="cta"
          className={styles.ctaSection}
          aria-labelledby="service-cta-heading"
          data-testid="service-section-cta"
        >
          <HomeIqaSectionBackdrop variant="waveB" flipX testId="service-iqa-backdrop-cta" />
          <div className={styles.ctaInner}>
            <div className={styles.ctaEditorialRow}>
              <div className={styles.ctaHeadlineCol}>
                <h2 id="service-cta-heading" className={styles.ctaTitle}>
                  <span className={styles.ctaHeadingLine}>
                    {offering.cta.headingLine}{' '}
                  </span>
                  <span className={styles.ctaHeadingHighlight}>
                    {offering.cta.headingHighlight}
                  </span>
                </h2>
                <p className={styles.ctaCopy}>{offering.cta.copy}</p>
              </div>

              <div className={styles.ctaActionCol}>
                <Link href="/contact-us" className={styles.ctaUnderlineLink}>
                  <span>{offering.cta.ctaLabel}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className={styles.ctaArrow}
                  >
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section
          id="faq"
          className={styles.faqSection}
          aria-labelledby={offering.faq.heading ? 'service-faq-heading' : undefined}
          aria-label={!offering.faq.heading ? offering.faq.kicker : undefined}
          data-testid="service-section-faq"
        >
          <HomeIqaSectionBackdrop variant="waveC" testId="service-iqa-backdrop-faq" />
          <div className={styles.container}>
            <motion.div className={styles.sectionHeader} {...FADE_UP}>
              <span className={styles.sectionKicker}>{offering.faq.kicker}</span>
              {offering.faq.heading && (
                <h2 id="service-faq-heading" className={styles.sectionHeading}>
                  {offering.faq.heading}
                </h2>
              )}
            </motion.div>

            <div className={styles.faqList}>
              {offering.faq.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const answerId = `service-faq-answer-${offering.slug}-${idx}`;
                return (
                  <div
                    key={item.question}
                    className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.faqQuestionBtn}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className={styles.faqPlus} aria-hidden="true">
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
                    {isOpen && (
                      <div id={answerId} className={styles.faqAnswer}>
                        <p>{item.answer}</p>
                      </div>
                    )}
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
