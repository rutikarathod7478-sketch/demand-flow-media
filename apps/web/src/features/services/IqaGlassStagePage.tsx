'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { IqaCta3DStage } from './IqaCta3DStage';
import { IqaCtaBackdrop } from './IqaCtaBackdrop';
import { IqaFaq3DStage } from './IqaFaq3DStage';
import { IqaFaqBackdrop } from './IqaFaqBackdrop';
import { IqaMeasure3DStage } from './IqaMeasure3DStage';
import { IqaMeasureBackdrop } from './IqaMeasureBackdrop';
import { IqaProblem3DStage } from './IqaProblem3DStage';
import { IqaProblemBackdrop } from './IqaProblemBackdrop';
import { IqaProofBackdrop } from './IqaProofBackdrop';
import { IqaResult3DStage } from './IqaResult3DStage';
import { IqaResultBackdrop } from './IqaResultBackdrop';
import { IqaWhatWeDo3DStage } from './IqaWhatWeDo3DStage';
import { IqaWhatWeDoBackdrop } from './IqaWhatWeDoBackdrop';
import { IqaWhatYouGet3DStage } from './IqaWhatYouGet3DStage';
import { IqaWhatYouGetBackdrop } from './IqaWhatYouGetBackdrop';
import { SectionGlass3DBackdrop } from './SectionGlass3DBackdrop';
import type { ServiceOfferingPageConfig } from './service-pages.data';
import styles from './IqaGlassStagePage.module.css';

interface SonarSchoolPreview {
  readonly id: string;
  readonly label: string;
  readonly roles: string;
  readonly topics: string;
}

const IQA_SONAR_SCHOOLS: readonly SonarSchoolPreview[] = [
  {
    id: 'school-0',
    label: 'Account 01',
    roles: 'VP Demand Gen, CIO, InfoSec Lead',
    topics: 'Competitor Comparison, Pricing Page',
  },
  {
    id: 'school-1',
    label: 'Account 02',
    roles: 'CRO, VP RevOps, Marketing Ops Lead',
    topics: 'Category Evaluation, CRM Integration, Hiring Surge',
  },
  {
    id: 'school-2',
    label: 'Account 03',
    roles: 'Head of Growth, VP Finance',
    topics: 'Technology Stack Change, Vendor Shortlist',
  },
  {
    id: 'school-3',
    label: 'Account 04',
    roles: 'Director Pipeline, Technical Evaluator',
    topics: 'Research Topics, Product Benchmarks',
  },
];

const FADE_ENTRY = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 as const },
  transition: { duration: 0.42 },
};

/**
 * Isolated per-section frosted 3D vertical experience for /services/iqa matching
 * the bright ice-blue/white visual language: each of the 9 sections owns its own
 * ScrollTrigger progress (--df-p), SectionGlass3DBackdrop, and Mql3DViewportStage
 * so one section's scroll animation never leaks into or alters adjacent sections.
 */
export function IqaGlassStagePage({
  offering,
}: {
  readonly offering: ServiceOfferingPageConfig;
}) {
  const reducedMotion = useReducedMotion();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [sectionProgress, setSectionProgress] = useState<readonly number[]>([
    0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]);
  const [activeSchoolIdx, setActiveSchoolIdx] = useState<number>(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [faqPointer, setFaqPointer] = useState<{ readonly x: number; readonly y: number }>({
    x: 0,
    y: 0,
  });
  const [problemPointer, setProblemPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [resultPointer, setResultPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [measurePointer, setMeasurePointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [proofPointer, setProofPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [whatWeDoPointer, setWhatWeDoPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [whatYouGetPointer, setWhatYouGetPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });
  const [ctaPointer, setCtaPointer] = useState<{
    readonly x: number;
    readonly y: number;
  }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      /jsdom/i.test(window.navigator.userAgent)
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      sectionRefs.current.forEach((node, idx) => {
        if (!node) return;

        ScrollTrigger.create({
          trigger: node,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.35,
          onUpdate: (self) => {
            const p = Number(((self.progress - 0.5) * 2).toFixed(3));
            node.style.setProperty('--df-p', String(p));
            setSectionProgress((prev) => {
              if (prev[idx] === p) return prev;
              const next = [...prev];
              next[idx] = p;
              return next;
            });
          },
        });
      });
    }, shellRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const activeSchool = IQA_SONAR_SCHOOLS[activeSchoolIdx] ?? IQA_SONAR_SCHOOLS[0]!;

  return (
    <MotionConfig reducedMotion="user">
      <div ref={shellRef} className={styles.pageShell}>
        {/* 1. HERO */}
        <section
          id="hero"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className={`${styles.stageSection} ${styles.stageHero}`}
          aria-labelledby="service-hero-heading"
          data-testid="service-section-hero"
        >
          <SectionGlass3DBackdrop
            scrollProgress={sectionProgress[0] ?? 0}
            variant="a"
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div
                className={styles.copyCol}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42 }}
              >
                <span className={styles.heroPill}>{offering.shortName}</span>

                <h1 id="service-hero-heading" className={styles.heroHeading}>
                  {offering.hero.title}{' '}
                  <span className={styles.heroHighlight}>{offering.hero.highlight}</span>
                </h1>

                <p className={styles.bodyLead}>{offering.hero.subtitle}</p>

                <div className={styles.ctaRow}>
                  <Link href="/contact-us" className={styles.primaryGlassBtn}>
                    <span>{offering.hero.primaryCtaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <a
                    href={offering.hero.secondaryCtaHref ?? '#what-we-get'}
                    className={styles.secondaryGlassBtn}
                  >
                    <span className={styles.secondaryPlayBadge} aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M3.2 2.2L9.8 6L3.2 9.8V2.2Z" fill="#092c70" />
                      </svg>
                    </span>
                    <span>{offering.hero.secondaryCtaLabel}</span>
                  </a>
                </div>

                {offering.hero.proofPoints && offering.hero.proofPoints.length > 0 && (
                  <ul
                    className={styles.heroProofGrid}
                    aria-label="Key Proof Points"
                    data-testid="service-hero-proof-points"
                  >
                    {offering.hero.proofPoints.map((pt) => (
                      <li key={pt.label} className={styles.proofPointCard}>
                        <strong className={styles.proofPointVal}>{pt.value}</strong>
                        <span className={styles.proofPointLabel}>{pt.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>

              <div className={styles.visualCol}>
                <div className={styles.heroVisualWrapper} data-testid="iqa-sonar-scene">
                  <div className={styles.heroHourglassStage}>
                    <span className={styles.heroPedestalAura} aria-hidden="true" />
                    <span className={styles.heroNeckGlow} aria-hidden="true" />

                    <div className={styles.heroOrbitRingFront} aria-hidden="true">
                      <span className={styles.heroOrbitNodeA} />
                    </div>
                    <div className={styles.heroOrbitRingBack} aria-hidden="true">
                      <span className={styles.heroOrbitNodeB} />
                    </div>

                    <div className={styles.heroCenterFlow} aria-hidden="true">
                      <span className={styles.heroDropBeadA} />
                      <span className={styles.heroDropBeadB} />
                      <span className={styles.heroDropBeadC} />
                    </div>

                    <Image
                      src="/images/services/iqa-hero-hourglass.png"
                      alt="3D transparent glass hourglass funnel with glowing blue intent flow"
                      width={1024}
                      height={1024}
                      priority
                      className={styles.heroHourglassImg}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section
          id="the-problem"
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          className={`${styles.stageSection} ${styles.stageProblemSection}`}
          aria-label={offering.problem.kicker}
          data-testid="service-section-the-problem"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setProblemPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setProblemPointer({ x: 0, y: 0 });
          }}
        >
          <IqaProblemBackdrop
            scrollProgress={sectionProgress[1] ?? 0}
            pointerX={problemPointer.x}
            pointerY={problemPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.problemCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.problemStagePill}>2. {offering.problem.kicker}</span>
                <ul className={styles.iconBulletList}>
                  {offering.problem.painPoints.map((point) => (
                    <li key={point.detail} className={styles.iconBulletRow}>
                      <span className={styles.problemCrossBadge} aria-hidden="true">
                        ✕
                      </span>
                      <span>{point.detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaProblem3DStage
                  scrollProgress={sectionProgress[1] ?? 0}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO */}
        <section
          id="what-we-do"
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          className={`${styles.stageSection} ${styles.stageWhatWeDoSection}`}
          aria-label={offering.whatWeDo.kicker}
          data-testid="service-section-what-we-do"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setWhatWeDoPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setWhatWeDoPointer({ x: 0, y: 0 });
          }}
        >
          <IqaWhatWeDoBackdrop
            scrollProgress={sectionProgress[2] ?? 0}
            pointerX={whatWeDoPointer.x}
            pointerY={whatWeDoPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.whatWeDoCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.whatWeDoStagePill}>3. {offering.whatWeDo.kicker}</span>
                <ul className={styles.iconBulletList}>
                  {offering.whatWeDo.steps.map((step) => (
                    <li key={step.number} className={styles.iconBulletRow}>
                      <span className={styles.checkBadge} aria-hidden="true">
                        ✓
                      </span>
                      <div>
                        <span className={styles.stepTitleInline}>{step.title}</span>{' '}
                        <span>{step.description}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaWhatWeDo3DStage
                  scrollProgress={sectionProgress[2] ?? 0}
                  reducedMotion={reducedMotion}
                  steps={offering.whatWeDo.steps}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHAT YOU GET */}
        <section
          id="what-we-get"
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          className={`${styles.stageSection} ${styles.stageWhatYouGetSection}`}
          aria-label={offering.whatWeGet.kicker}
          data-testid="service-section-what-we-get"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setWhatYouGetPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setWhatYouGetPointer({ x: 0, y: 0 });
          }}
        >
          <IqaWhatYouGetBackdrop
            scrollProgress={sectionProgress[3] ?? 0}
            pointerX={whatYouGetPointer.x}
            pointerY={whatYouGetPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.whatYouGetCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.whatYouGetStagePill}>4. {offering.whatWeGet.kicker}</span>
                <ul className={styles.iconBulletList}>
                  {offering.whatWeGet.deliverables.map((item) => (
                    <li key={item.title} className={styles.iconBulletRow}>
                      <span className={styles.checkBadge} aria-hidden="true">
                        ✓
                      </span>
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.heroSchoolsOverlay}>
                  <div
                    className={styles.heroSchoolsRow}
                    role="group"
                    aria-label="Detected target account briefs"
                  >
                    {IQA_SONAR_SCHOOLS.map((school, idx) => {
                      const isActive = activeSchoolIdx === idx;
                      return (
                        <button
                          key={school.id}
                          type="button"
                          onMouseEnter={() => setActiveSchoolIdx(idx)}
                          onFocus={() => setActiveSchoolIdx(idx)}
                          onClick={() => setActiveSchoolIdx(idx)}
                          data-testid={`sonar-school-${idx}`}
                          className={`${styles.iqaSchoolChip} ${
                            isActive ? styles.iqaSchoolChipActive : ''
                          }`}
                        >
                          {school.label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className={styles.schoolInspectorGlass}
                    data-testid="sonar-school-inspector"
                    role="region"
                    aria-label="Detected buying group roles and intent topics"
                  >
                    <div className={styles.inspectorTopLine}>
                      <span>{activeSchool.label}</span>
                      <span>Signal Match</span>
                    </div>
                    <div>Roles: {activeSchool.roles}</div>
                    <div>Topics: {activeSchool.topics}</div>
                  </div>
                </div>
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaWhatYouGet3DStage
                  scrollProgress={sectionProgress[3] ?? 0}
                  reducedMotion={reducedMotion}
                  activeAccount={activeSchool}
                  activeIndex={activeSchoolIdx}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. THE RESULTS */}
        <section
          id="the-result"
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
          className={`${styles.stageSection} ${styles.stageResultSection}`}
          aria-label={offering.result.kicker}
          data-testid="service-section-the-result"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setResultPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setResultPointer({ x: 0, y: 0 });
          }}
        >
          <IqaResultBackdrop
            scrollProgress={sectionProgress[4] ?? 0}
            pointerX={resultPointer.x}
            pointerY={resultPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.resultCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.resultStagePill}>5. {offering.result.kicker}</span>
                {offering.hero.proofPoints && offering.hero.proofPoints.length >= 3 && (
                  <div className={styles.resultKpiRow}>
                    {offering.hero.proofPoints.slice(0, 3).map((kpi, idx) => (
                      <div key={kpi.label} className={styles.resultKpiCard}>
                        <span className={styles.resultKpiIcon} aria-hidden="true">
                          {idx === 0 && (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M4 19V14M9 19V11M14 19V8M19 19V5"
                                stroke="#0b63ce"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                              />
                              <path
                                d="M3.5 11.5L9.5 7.5L13.5 9.5L19.5 3.5M19.5 3.5H15.5M19.5 3.5V7.5"
                                stroke="#2563eb"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                          {idx === 1 && (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              <circle
                                cx="12"
                                cy="12"
                                r="8.5"
                                stroke="#2563eb"
                                strokeWidth="2"
                              />
                              <circle
                                cx="12"
                                cy="12"
                                r="4.5"
                                stroke="#0b63ce"
                                strokeWidth="2"
                              />
                              <circle cx="12" cy="12" r="1.8" fill="#2563eb" />
                            </svg>
                          )}
                          {idx === 2 && (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"
                                fill="#2563eb"
                                stroke="#0b63ce"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        <strong className={styles.resultKpiVal}>{kpi.value}</strong>
                        <span className={styles.resultKpiLabel}>{kpi.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                {offering.result.outcomeBullets && (
                  <ul className={styles.iconBulletList}>
                    {offering.result.outcomeBullets.map((line) => (
                      <li key={line} className={styles.iconBulletRow}>
                        <span className={styles.checkBadge} aria-hidden="true">
                          ✓
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaResult3DStage
                  scrollProgress={sectionProgress[4] ?? 0}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. HOW WE MEASURE */}
        <section
          id="how-we-measure"
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
          className={`${styles.stageSection} ${styles.stageMeasureSection}`}
          aria-label={offering.howWeMeasure.kicker}
          data-testid="service-section-how-we-measure"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setMeasurePointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setMeasurePointer({ x: 0, y: 0 });
          }}
        >
          <IqaMeasureBackdrop
            scrollProgress={sectionProgress[5] ?? 0}
            pointerX={measurePointer.x}
            pointerY={measurePointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.measureCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.measureStagePill}>
                  6. {offering.howWeMeasure.kicker}
                </span>
                {offering.howWeMeasure.intro && (
                  <p className={styles.bodyLead}>{offering.howWeMeasure.intro}</p>
                )}
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaMeasure3DStage
                  scrollProgress={sectionProgress[5] ?? 0}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. PROOF */}
        <section
          id="proof"
          ref={(el) => {
            sectionRefs.current[6] = el;
          }}
          className={`${styles.stageSection} ${styles.stageProofSection}`}
          aria-label={offering.proof.kicker}
          data-testid="service-section-proof"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setProofPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setProofPointer({ x: 0, y: 0 });
          }}
        >
          <IqaProofBackdrop
            scrollProgress={sectionProgress[6] ?? 0}
            pointerX={proofPointer.x}
            pointerY={proofPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <motion.div
              className={styles.proofSingleLayout}
              style={
                {
                  '--df-proof-mx': (reducedMotion ? 0 : proofPointer.x).toFixed(3),
                  '--df-proof-my': (reducedMotion ? 0 : proofPointer.y).toFixed(3),
                } as CSSProperties
              }
              {...FADE_ENTRY}
            >
              <span className={styles.proofStagePill}>7. {offering.proof.kicker}</span>
              {offering.proof.testimonials.map((item) => (
                <div key={item.author} className={styles.proofCardWrap}>
                  <div className={styles.proofGlass3DStage}>
                    <blockquote className={styles.quoteGlassCard}>
                      <span className={styles.quoteMark} aria-hidden="true">
                        “
                      </span>
                      <p className={styles.quoteBody}>{item.quote}</p>
                      <footer className={styles.quoteAuthorRow}>
                        <span className={styles.quoteAvatarBadge} aria-hidden="true">
                          VP
                        </span>
                        <span className={styles.quoteAuthor}>{item.author}</span>
                      </footer>
                    </blockquote>
                  </div>

                  <div className={styles.quoteDots} aria-hidden="true">
                    <span className={styles.dotActive} />
                    <span className={styles.dotMuted} />
                    <span className={styles.dotMuted} />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 8. CTA */}
        <section
          id="cta"
          ref={(el) => {
            sectionRefs.current[7] = el;
          }}
          className={`${styles.stageSection} ${styles.stageCtaSection}`}
          aria-labelledby="service-cta-heading"
          data-testid="service-section-cta"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setCtaPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setCtaPointer({ x: 0, y: 0 });
          }}
        >
          <IqaCtaBackdrop
            scrollProgress={sectionProgress[7] ?? 0}
            pointerX={ctaPointer.x}
            pointerY={ctaPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.ctaCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.ctaStagePill}>8. CTA</span>
                <h2 id="service-cta-heading" className={styles.sectionHeading}>
                  {offering.cta.headingLine}{' '}
                  <span className={styles.heroHighlight}>
                    {offering.cta.headingHighlight}
                  </span>
                </h2>
                <p className={styles.bodyLead}>{offering.cta.copy}</p>
                <div className={styles.ctaRow}>
                  <Link href="/contact-us" className={styles.primaryGlassBtn}>
                    <span>{offering.cta.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaCta3DStage
                  scrollProgress={sectionProgress[7] ?? 0}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section
          id="faq"
          ref={(el) => {
            sectionRefs.current[8] = el;
          }}
          className={`${styles.stageSection} ${styles.stageFaqSection}`}
          aria-label={offering.faq.kicker}
          data-testid="service-section-faq"
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            setFaqPointer({
              x: Math.max(-1, Math.min(1, nx)),
              y: Math.max(-1, Math.min(1, ny)),
            });
          }}
          onPointerLeave={() => {
            setFaqPointer({ x: 0, y: 0 });
          }}
        >
          <IqaFaqBackdrop
            scrollProgress={sectionProgress[8] ?? 0}
            pointerX={faqPointer.x}
            pointerY={faqPointer.y}
            reducedMotion={reducedMotion}
          />
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              <motion.div className={`${styles.copyCol} ${styles.faqCopyCol}`} {...FADE_ENTRY}>
                <span className={styles.faqStagePill}>9. {offering.faq.kicker}</span>
                <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>

                <div className={styles.faqStack}>
                  {offering.faq.items.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    const answerId = `iqa-faq-answer-${idx}`;
                    return (
                      <div
                        key={item.question}
                        className={`${styles.faqPillCard} ${
                          isOpen ? styles.faqPillCardOpen : ''
                        }`}
                      >
                        <button
                          type="button"
                          className={styles.faqTrigger}
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        >
                          <span>{item.question}</span>
                          <span className={styles.faqPlusIcon} aria-hidden="true">
                            {isOpen ? (
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path
                                  d="M2.5 7H11.5"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                />
                              </svg>
                            ) : (
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path
                                  d="M7 2.5V11.5M2.5 7H11.5"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                />
                              </svg>
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div id={answerId} className={styles.faqAnswerPanel}>
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <div className={styles.visualCol} aria-hidden="true">
                <IqaFaq3DStage
                  scrollProgress={sectionProgress[8] ?? 0}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
