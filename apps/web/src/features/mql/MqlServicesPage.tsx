'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import homeCtaStyles from '@/features/home/FinalCtaSection.module.css';
import homeFaqStyles from '@/features/home/FaqSection.module.css';
import { SectionGlass3DBackdrop } from '@/features/services/SectionGlass3DBackdrop';
import { Mql3DViewportStage } from './Mql3DViewportStage';
import {
  MQL_CTA_CONTENT,
  MQL_FAQ_CONTENT,
  MQL_HERO_CONTENT,
  MQL_MEASURE_CONTENT,
  MQL_PROBLEM_CONTENT,
  MQL_RESULT_CONTENT,
  MQL_TESTIMONIAL_CONTENT,
  MQL_WHAT_WE_DO_CONTENT,
  MQL_WHAT_YOU_GET_CONTENT,
} from './mql.data';
import styles from './MqlServicesPage.module.css';

function KpiCountValue({
  valueNumber,
  decimals = 0,
  suffix,
  active,
  reducedMotion,
}: {
  readonly valueNumber: number;
  readonly decimals?: number;
  readonly suffix: string;
  readonly active: boolean;
  readonly reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState<number>(valueNumber);

  useEffect(() => {
    if (!active || reducedMotion) {
      setDisplay(valueNumber);
      return;
    }

    let rafId = 0;
    const durationMs = 850;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(valueNumber * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [active, reducedMotion, valueNumber]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

/**
 * Full 9-section vertical 3D animated MQL Services experience built on the light
 * frosted-glass storyboard aesthetic, Three.js/R3F viewport-windowed 3D scenes,
 * scroll-linked 3D perspective depth, interactive testimonial carousel, and FAQ accordion.
 */
export function MqlServicesPage() {
  const reducedMotion = useReducedMotion();
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [sectionScrollMap, setSectionScrollMap] = useState<readonly number[]>([
    0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]);
  const [resultVisible, setResultVisible] = useState<boolean>(false);
  const [storyOpen, setStoryOpen] = useState<boolean>(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (reducedMotion) {
      setResultVisible(true);
      return;
    }

    let rafId = 0;

    const updateScrollPositions = () => {
      rafId = 0;
      const vh = Math.max(1, window.innerHeight);
      const nextProgress: number[] = [];

      for (let i = 0; i < 9; i++) {
        const el = sectionRefs.current[i];
        if (!el) {
          nextProgress.push(0);
          continue;
        }
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const normalized = Math.max(-1, Math.min(1, centerOffset / vh));
        el.style.setProperty('--df-mql-p', normalized.toFixed(3));
        nextProgress.push(normalized);

        if (i === 4 && rect.top < vh * 0.85 && rect.bottom > 0) {
          setResultVisible(true);
        }
      }

      setSectionScrollMap(nextProgress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollPositions);
      }
    };

    updateScrollPositions();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!storyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setStoryOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [storyOpen]);

  const activeSlide =
    MQL_TESTIMONIAL_CONTENT.slides[activeSlideIdx] ?? MQL_TESTIMONIAL_CONTENT.slides[0]!;

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.pageRoot}>
        {/* Floating Quick Anchor Bar (matches storyboard quick-jump links) */}
        <nav
          className={styles.floatingSubBarWrap}
          aria-label="MQL Services Section Navigation"
          data-testid="mql-floating-subbar"
        >
          <div className={styles.floatingSubBar}>
            <span className={styles.subBarBrand}>MQL Services</span>
            <a href="#what-we-do" className={styles.subBarLink}>
              About
            </a>
            <a href="#the-result" className={styles.subBarLink}>
              Results
            </a>
            <a href="#faq" className={styles.subBarLink}>
              FAQ
            </a>
            <Link href="/contact-us" className={styles.subBarCta}>
              Book a Meeting &rarr;
            </Link>
          </div>
        </nav>

        {/* SECTION 1: HERO – The Lead Qualification Journey */}
        <section
          id="hero"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className={`${styles.stageSection} ${styles.heroSection}`}
          aria-labelledby="mql-hero-heading"
          data-testid="mql-section-1-hero"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[0] ?? 0}
            variant="a"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className={styles.heroLabel}>{MQL_HERO_CONTENT.badge}</span>
                <h1 id="mql-hero-heading" className={styles.heroTitle}>
                  {MQL_HERO_CONTENT.heading}
                </h1>
                <p className={styles.leadText}>{MQL_HERO_CONTENT.subheading}</p>

                <div className={styles.ctaGroup}>
                  <a href="#what-we-do" className={styles.primaryBtn}>
                    <span>{MQL_HERO_CONTENT.primaryCta}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => setStoryOpen(true)}
                    data-testid="mql-watch-story-btn"
                  >
                    <span aria-hidden="true">▶</span>
                    <span>{MQL_HERO_CONTENT.secondaryCta}</span>
                  </button>
                </div>
              </motion.div>

              <Mql3DViewportStage
                variant="hero-hourglass"
                scrollProgress={sectionScrollMap[0] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D transparent glass hourglass funnel with blue liquid energy and rising particles"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: The Problem – Too Many Unqualified Leads? */}
        <section
          id="the-problem"
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          className={`${styles.stageSection} ${styles.stageSectionLight}`}
          aria-labelledby="mql-problem-heading"
          data-testid="mql-section-2-problem"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[1] ?? 0}
            variant="b"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_PROBLEM_CONTENT.pill}</span>
                <h2 id="mql-problem-heading" className={styles.sectionTitle}>
                  {MQL_PROBLEM_CONTENT.heading}
                </h2>
                <p className={styles.leadText}>{MQL_PROBLEM_CONTENT.description}</p>

                <ul className={styles.checklistItems}>
                  {MQL_PROBLEM_CONTENT.items.map((item) => (
                    <li key={item} className={styles.checklistRow}>
                      <span className={styles.problemCross} aria-hidden="true">
                        ✕
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <Mql3DViewportStage
                variant="problem-sphere"
                scrollProgress={sectionScrollMap[1] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D transparent glass sphere containing unqualified prospect figures and pulsing warning alert"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: What We Do – Our MQL Qualification Engine */}
        <section
          id="what-we-do"
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          className={styles.stageSection}
          aria-labelledby="mql-what-we-do-heading"
          data-testid="mql-section-3-what-we-do"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[2] ?? 0}
            variant="a"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_WHAT_WE_DO_CONTENT.pill}</span>
                <h2 id="mql-what-we-do-heading" className={styles.sectionTitle}>
                  {MQL_WHAT_WE_DO_CONTENT.heading}
                </h2>
                <p className={styles.leadText}>{MQL_WHAT_WE_DO_CONTENT.description}</p>

                <ul className={styles.checklistItems}>
                  {MQL_WHAT_WE_DO_CONTENT.benefits.map((benefit) => (
                    <li key={benefit} className={styles.checklistRow}>
                      <span className={styles.blueCheck} aria-hidden="true">
                        ✓
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <Mql3DViewportStage
                variant="engine-grid"
                scrollProgress={sectionScrollMap[2] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D qualification engine stages MQL, HQL, BANT, SQL and Appointment platform"
              >
                <div className={styles.engineGlassWrapper}>
                  <div className={styles.engineCardsGrid}>
                    {MQL_WHAT_WE_DO_CONTENT.stages.map((stage) => (
                      <div key={stage.code} className={styles.engineStageCard}>
                        <span className={styles.engineStageCode}>{stage.code}</span>
                        <span className={styles.engineStageName}>{stage.title}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact-us" className={styles.appointmentPlatformBtn}>
                    {MQL_WHAT_WE_DO_CONTENT.appointmentLabel} &rarr;
                  </Link>
                </div>
              </Mql3DViewportStage>
            </div>
          </div>
        </section>

        {/* SECTION 4: What You Get – A Complete MQL Package */}
        <section
          id="what-we-get"
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          className={`${styles.stageSection} ${styles.stageSectionLight}`}
          aria-labelledby="mql-what-you-get-heading"
          data-testid="mql-section-4-what-you-get"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[3] ?? 0}
            variant="b"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_WHAT_YOU_GET_CONTENT.pill}</span>
                <h2 id="mql-what-you-get-heading" className={styles.sectionTitle}>
                  {MQL_WHAT_YOU_GET_CONTENT.heading}
                </h2>
                <p className={styles.leadText}>{MQL_WHAT_YOU_GET_CONTENT.description}</p>

                <ul className={styles.checklistItems}>
                  {MQL_WHAT_YOU_GET_CONTENT.highlights.map((item) => (
                    <li key={item} className={styles.checklistRow}>
                      <span className={styles.blueCheck} aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <Mql3DViewportStage
                variant="package-dashboard"
                scrollProgress={sectionScrollMap[3] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D transparent glass MQL profile package card with verification badge"
              >
                <div className={styles.leadProfileCard}>
                  <div className={styles.profileHeaderRow}>
                    <div className={styles.avatarCircle} aria-hidden="true">
                      DF
                    </div>
                    <div className={styles.profileMeta}>
                      <strong className={styles.profileName}>
                        Verified ICP Lead Record
                      </strong>
                      <span className={styles.profileRole}>
                        Enterprise Buying Group · Intent & Fit Verified
                      </span>
                    </div>
                  </div>
                  <div className={styles.badgeStrip}>
                    <span className={styles.badgeChip}>Verified MQL</span>
                    <span className={styles.badgeChip}>Email & Analytics Ready</span>
                    <span className={styles.badgeChip}>Custom Report</span>
                  </div>
                </div>
              </Mql3DViewportStage>
            </div>
          </div>
        </section>

        {/* SECTION 5: The Result – More Qualified Leads. More Revenue. */}
        <section
          id="the-result"
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
          className={styles.stageSection}
          aria-labelledby="mql-result-heading"
          data-testid="mql-section-5-result"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[4] ?? 0}
            variant="a"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_RESULT_CONTENT.pill}</span>
                <h2 id="mql-result-heading" className={styles.sectionTitle}>
                  {MQL_RESULT_CONTENT.heading}
                </h2>
                <p className={styles.leadText}>{MQL_RESULT_CONTENT.description}</p>

                <div className={styles.kpiGrid}>
                  {MQL_RESULT_CONTENT.kpis.map((kpi) => (
                    <div key={kpi.label} className={styles.kpiGlassCard}>
                      <strong className={styles.kpiValue}>
                        <KpiCountValue
                          valueNumber={kpi.valueNumber}
                          decimals={kpi.decimals}
                          suffix={kpi.suffix}
                          active={resultVisible}
                          reducedMotion={reducedMotion}
                        />
                      </strong>
                      <span className={styles.kpiLabel}>{kpi.label}</span>
                    </div>
                  ))}
                </div>
                <p className={styles.disclaimerCaption}>
                  {MQL_RESULT_CONTENT.referenceNote}
                </p>
              </motion.div>

              <Mql3DViewportStage
                variant="result-growth"
                scrollProgress={sectionScrollMap[4] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D rising translucent blue glass growth bars and upward curved arrow"
              />
            </div>
          </div>
        </section>

        {/* SECTION 6: How We Measure – Track Every Stage */}
        <section
          id="how-we-measure"
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
          className={`${styles.stageSection} ${styles.stageSectionLight}`}
          aria-labelledby="mql-measure-heading"
          data-testid="mql-section-6-measure"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[5] ?? 0}
            variant="b"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_MEASURE_CONTENT.pill}</span>
                <h2 id="mql-measure-heading" className={styles.sectionTitle}>
                  {MQL_MEASURE_CONTENT.heading}
                </h2>
                <p className={styles.leadText}>{MQL_MEASURE_CONTENT.description}</p>

                <ul className={styles.checklistItems}>
                  {MQL_MEASURE_CONTENT.checklist.map((item) => (
                    <li key={item} className={styles.checklistRow}>
                      <span className={styles.blueCheck} aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <Mql3DViewportStage
                variant="measure-analytics"
                scrollProgress={sectionScrollMap[5] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="3D frosted glass analytics dashboard with line chart, blue bar chart, and 92% MQL Quality ring"
              >
                <div className={styles.analyticsGlassBoard}>
                  <svg
                    width="165"
                    height="90"
                    viewBox="0 0 165 90"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="8" y="54" width="16" height="30" rx="3" fill="#dcebff" />
                    <rect x="34" y="42" width="16" height="42" rx="3" fill="#64b5f6" />
                    <rect x="60" y="30" width="16" height="54" rx="3" fill="#3b9eff" />
                    <rect x="86" y="18" width="16" height="66" rx="3" fill="#0878e8" />
                    <rect x="112" y="10" width="16" height="74" rx="3" fill="#092c70" />
                    <path
                      d="M14 48 L42 36 L68 25 L94 14 L122 6"
                      stroke="#0878e8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className={styles.qualityRingWrap}>
                    <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        fill="none"
                        stroke="#dcebff"
                        strokeWidth="8"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        fill="none"
                        stroke="#0878e8"
                        strokeWidth="8"
                        strokeDasharray="220 240"
                        strokeLinecap="round"
                        transform="rotate(-90 48 48)"
                      />
                    </svg>
                    <div className={styles.qualityCenterLabel}>
                      <strong className={styles.qualityScore}>
                        {MQL_MEASURE_CONTENT.qualityScore}%
                      </strong>
                      <span className={styles.qualitySub}>
                        {MQL_MEASURE_CONTENT.qualityLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Mql3DViewportStage>
            </div>
          </div>
        </section>

        {/* SECTION 7: One Testimonial */}
        <section
          id="testimonial"
          ref={(el) => {
            sectionRefs.current[6] = el;
          }}
          className={styles.stageSection}
          aria-labelledby="mql-testimonial-heading"
          data-testid="mql-section-7-testimonial"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionScrollMap[6] ?? 0}
            variant="a"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitLayout}>
              <motion.div
                className={styles.textColumn}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <span className={styles.stageBadge}>{MQL_TESTIMONIAL_CONTENT.pill}</span>
                <h2 id="mql-testimonial-heading" className={styles.sectionTitle}>
                  Trusted by Demand Leaders
                </h2>

                <blockquote
                  key={activeSlide.id}
                  className={styles.testimonialCard}
                  data-testid="mql-testimonial-card"
                >
                  <span className={styles.quoteSymbol} aria-hidden="true">
                    “
                  </span>
                  <p className={styles.quoteQuote}>{activeSlide.quote}</p>
                  <footer className={styles.testimonialAuthorRow}>
                    <div className={styles.avatarCircle} aria-hidden="true">
                      {activeSlide.initials}
                    </div>
                    <div>
                      <strong className={styles.authorName}>{activeSlide.name}</strong>
                      <span className={styles.authorRole}>{activeSlide.designation}</span>
                    </div>
                  </footer>
                </blockquote>

                <div
                  className={styles.carouselDots}
                  role="group"
                  aria-label="Testimonial slides"
                >
                  {MQL_TESTIMONIAL_CONTENT.slides.map((slide, idx) => {
                    const isActive = idx === activeSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        aria-label={`View testimonial from ${slide.name}`}
                        aria-pressed={isActive}
                        data-testid={`mql-testimonial-dot-${idx}`}
                        onClick={() => setActiveSlideIdx(idx)}
                        className={`${styles.carouselDotBtn} ${
                          isActive ? styles.carouselDotBtnActive : ''
                        }`}
                      />
                    );
                  })}
                </div>
                <p className={styles.disclaimerCaption}>{MQL_TESTIMONIAL_CONTENT.note}</p>
              </motion.div>

              <Mql3DViewportStage
                variant="testimonial-orb"
                scrollProgress={sectionScrollMap[6] ?? 0}
                reducedMotion={reducedMotion}
                ariaLabel="Floating 3D glass planes and orbs reflecting ambient blue light"
              />
            </div>
          </div>
        </section>

        {/* SECTION 8: CTA – Ready to Supercharge Your Pipeline? */}
        <section
          id="cta"
          ref={(el) => {
            sectionRefs.current[7] = el;
          }}
          className={homeCtaStyles.finalCtaSection}
          aria-labelledby="mql-cta-heading"
          data-testid="mql-section-8-cta"
        >
          <HomeIqaSectionBackdrop
            variant="waveC"
            flipX
            testId="section-3d-backdrop"
          />
          <div className={homeCtaStyles.inner}>
            <motion.div
              className={homeCtaStyles.editorialRow}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35 }}
            >
              <div className={homeCtaStyles.headlineCol}>
                <h2 id="mql-cta-heading" className={homeCtaStyles.heading}>
                  <span className={homeCtaStyles.headingLine}>
                    Ready to Supercharge{' '}
                  </span>
                  <span className={homeCtaStyles.headingHighlight}>
                    Your Pipeline?
                  </span>
                </h2>
                <p className={homeCtaStyles.supporting}>
                  {MQL_CTA_CONTENT.description}
                </p>
              </div>

              <div className={homeCtaStyles.ctaCol}>
                <Link href="/contact-us" className={homeCtaStyles.signalAuditBtn}>
                  <span className={homeCtaStyles.btnCurtainClip} aria-hidden="true">
                    <span className={homeCtaStyles.btnCurtain} />
                  </span>
                  <span className={homeCtaStyles.btnMainLabel}>
                    {MQL_CTA_CONTENT.buttonLabel}
                  </span>
                  <span className={homeCtaStyles.btnDivider} aria-hidden="true" />
                  <span className={homeCtaStyles.btnArrowBox} aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={homeCtaStyles.ctaArrow}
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
            </motion.div>
          </div>
        </section>

        {/* SECTION 9: Frequently Asked Questions */}
        <section
          id="faq"
          ref={(el) => {
            sectionRefs.current[8] = el;
          }}
          className={homeFaqStyles.faqSection}
          aria-labelledby="mql-faq-heading"
          data-testid="mql-section-9-faq"
        >
          <HomeIqaSectionBackdrop
            variant="waveA"
            testId="section-3d-backdrop"
          />
          <div className={homeFaqStyles.inner}>
            <div className={homeFaqStyles.introCol}>
              <p className={homeFaqStyles.kicker}>FAQ</p>
              <h2 id="mql-faq-heading" className={homeFaqStyles.heading}>
                {MQL_FAQ_CONTENT.heading}
              </h2>
              <p className={homeFaqStyles.subtext}>
                Clear answers on our MQL qualification engine, verification standards,
                and how we hand off ready-to-work leads to your sales team.
              </p>
              <Link href="/contact-us" className={homeFaqStyles.contactCta}>
                <span>Talk to Our Sales Team</span>
                <svg
                  width="16"
                  height="16"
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
            </div>

            <div className={homeFaqStyles.accordionList}>
              {MQL_FAQ_CONTENT.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const answerId = `mql-faq-answer-${idx}`;
                return (
                  <div
                    key={item.question}
                    className={`${homeFaqStyles.faqItem} ${
                      isOpen ? homeFaqStyles.faqItemOpen : ''
                    }`}
                  >
                    <button
                      type="button"
                      className={homeFaqStyles.faqTrigger}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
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
                        id={answerId}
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

        {/* Accessible Watch Story Modal */}
        {storyOpen && (
          <div
            className={styles.storyBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mql-story-title"
            data-testid="mql-story-modal"
          >
            <div className={styles.storyDialog}>
              <div className={styles.storyDialogHeader}>
                <h2 id="mql-story-title" className={styles.storyDialogTitle}>
                  The Lead Qualification Journey
                </h2>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className={styles.storyCloseBtn}
                  data-testid="mql-story-close"
                >
                  Close
                </button>
              </div>
              <ul className={styles.checklistItems}>
                {MQL_HERO_CONTENT.storySummary.map((line) => (
                  <li key={line} className={styles.checklistRow}>
                    <span className={styles.blueCheck} aria-hidden="true">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
