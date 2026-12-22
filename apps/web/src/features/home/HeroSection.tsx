'use client';

import { MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './HeroSection.module.css';

interface DecisionSignalNode {
  readonly id: string;
  readonly dayOffset: string;
  readonly title: string;
  readonly readout: string;
  readonly leadShare: string;
  readonly angleDeg: number;
}

const DECISION_SIGNALS: readonly DecisionSignalNode[] = [
  {
    id: 'competitor',
    dayOffset: 'Day -18',
    title: 'Competitor Research',
    readout: 'Shortlist & vendor comparisons underway 18 days before any form fill.',
    leadShare: '34%',
    angleDeg: -135,
  },
  {
    id: 'pricing',
    dayOffset: 'Day -11',
    title: 'Pricing Page Surge',
    readout: 'Multiple stakeholders evaluating tiers & ROI while still anonymous.',
    leadShare: '58%',
    angleDeg: -42,
  },
  {
    id: 'hiring',
    dayOffset: 'Day -6',
    title: 'Tech & Role Shifts',
    readout: 'Stack changes and initiative hiring confirm active budget & urgency.',
    leadShare: '74%',
    angleDeg: 142,
  },
];

const FORMULA_TEXT = 'Signal + ICP fit = A Qualified Opportunity.';

export function HeroSection() {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const [typedCharCount, setTypedCharCount] = useState(FORMULA_TEXT.length);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const activeSignal = DECISION_SIGNALS[selectedIdx] ?? DECISION_SIGNALS[0]!;

  useEffect(() => {
    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      /jsdom/i.test(window.navigator.userAgent)
    ) {
      setTypedCharCount(FORMULA_TEXT.length);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let count = 1;
    setTypedCharCount(count);

    const scheduleNext = () => {
      const delayMs = count >= FORMULA_TEXT.length ? 2200 : 55;
      timeoutId = setTimeout(() => {
        count = count >= FORMULA_TEXT.length ? 1 : count + 1;
        setTypedCharCount(count);
        scheduleNext();
      }, delayMs);
    };

    scheduleNext();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  const handleStagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const mx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const my = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    el.style.setProperty('--df-hero-mx', mx.toFixed(3));
    el.style.setProperty('--df-hero-my', my.toFixed(3));
  };

  const handleStagePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--df-hero-mx', '0');
    el.style.setProperty('--df-hero-my', '0');
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.heroSection}
        aria-labelledby="hero-heading"
        data-testid="hero-section"
      >
        <div className={styles.heroBgWrap} aria-hidden="true">
          <Image
            src="/images/hero/hero-team-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroBgImage}
          />
          <div className={styles.heroBgOverlay} />
        </div>
        <div className={styles.inner}>
          <motion.div
            className={styles.content}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>The Problem</span>

            <h1 id="hero-heading" className={styles.headline}>
              Pipeline Built on Signals,{' '}
              <span className={styles.headlineHighlight}>Not Form Fills.</span>
            </h1>

            <p className={styles.subheadline}>
              Most demand gen programs count form fills and call them qualified. But a
              buyer who downloads a whitepaper is not the same as a buyer who is comparing
              vendors, checking pricing, and hiring for a role that points to a new
              initiative.
            </p>

            <p className={styles.subheadline}>
              The accounts most likely to buy are already in-market. They are researching
              competitors, visiting pricing pages, and changing their tech stack. Those
              are buying signals. Without them, outbound is guesswork. With them, sales
              walks into conversations that are already half decided.
            </p>

            <div className={styles.ctaGroup}>
              <Link href="/services" className={styles.primaryCta}>
                <span>Explore Our Services</span>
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

              <Link href="/contact-us" className={styles.secondaryCta}>
                Let&apos;s Talk
              </Link>
            </div>

            <div className={styles.pillarStrip} aria-label="Core Qualification Formula">
              <span className={styles.pillarChip}>
                <span className={styles.pillarSpark} aria-hidden="true">
                  ✓
                </span>
                <span className={styles.srOnly}>{FORMULA_TEXT}</span>
                <span className={styles.typewriterWrap} aria-hidden="true">
                  <span className={styles.typewriterReserve}>{FORMULA_TEXT}</span>
                  <span className={styles.typewriterLive}>
                    {FORMULA_TEXT.slice(0, typedCharCount)}
                    {!reducedMotion ? <span className={styles.typewriterCursor} /> : null}
                  </span>
                </span>
              </span>
            </div>
          </motion.div>

          <motion.div
            ref={stageRef}
            className={styles.visualStage}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
          >
            <div
              className={styles.prismStage}
              role="region"
              aria-label="Interactive pre-form buying decision prism"
            >
              <span className={styles.ambientFloorGlow} aria-hidden="true" />
              <span className={styles.cobaltPearlA} aria-hidden="true" />
              <span className={styles.cobaltPearlB} aria-hidden="true" />

              {/* Tilted 3D Orbital Glass Halo */}
              <div className={styles.orbitalHaloWrap} aria-hidden="true">
                <div className={styles.orbitalHaloRing}>
                  <span className={styles.orbitalSatelliteDot} />
                </div>
              </div>

              {/* Central Circular Frosted Crystal Decision Lens */}
              <div className={styles.crystalLensShell}>
                <svg
                  className={styles.decisionArcSvg}
                  viewBox="0 0 300 300"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="dfHeroSignalArcGrad"
                      x1="36"
                      y1="220"
                      x2="264"
                      y2="70"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="52%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#0f295c" />
                    </linearGradient>
                  </defs>

                  {/* Full pale glass background track */}
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    className={styles.arcTrackMuted}
                  />

                  {/* Animated pre-form buyer momentum arc (~68% of cycle before form fill) */}
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    stroke="url(#dfHeroSignalArcGrad)"
                    className={styles.arcSignalFill}
                    transform="rotate(-212 150 150)"
                  />

                  {/* Animated dashed pulse sweeping toward active signal angle */}
                  <circle
                    cx="150"
                    cy="150"
                    r="102"
                    className={styles.arcPulseSweep}
                    style={{
                      transform: `rotate(${activeSignal.angleDeg}deg)`,
                      transformOrigin: '150px 150px',
                    }}
                  />
                </svg>

                {/* Inner Crystal Disc Readout */}
                <div className={styles.crystalCoreDisc}>
                  <span className={styles.coreStatusPill}>
                    <span className={styles.pulseDot} aria-hidden="true" />
                    Pre-Form Window
                  </span>
                  <strong className={styles.corePercent}>{activeSignal.leadShare}</strong>
                  <span className={styles.coreSublabel}>Decision Already Made</span>
                  <span className={styles.coreDivider} aria-hidden="true" />
                  <span className={styles.coreFormulaTag}>Intercepted Early</span>
                </div>
              </div>

              {/* Orbiting Clickable Glass Signal Nodes */}
              {DECISION_SIGNALS.map((node, idx) => {
                const isActive = idx === selectedIdx;
                const posClass =
                  idx === 0
                    ? styles.satTopLeft
                    : idx === 1
                      ? styles.satTopRight
                      : styles.satBottomLeft;

                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedIdx(idx)}
                    className={`${styles.orbitSatButton} ${posClass} ${
                      isActive ? styles.orbitSatActive : ''
                    }`}
                  >
                    <span className={styles.satDayBadge}>{node.dayOffset}</span>
                    <span className={styles.satTitle}>{node.title}</span>
                  </button>
                );
              })}

              {/* Dimmed Late Form-Fill Marker for Contrast */}
              <div className={styles.lateFormMarker} aria-hidden="true">
                <span className={styles.lateFormDot} />
                <span className={styles.lateFormLabel}>Day 0 · Form Fill</span>
              </div>

              {/* Floating Signal Insight Pill below the Sphere */}
              <div className={styles.insightFloatingStrip} aria-live="polite">
                <span className={styles.insightBadge}>{activeSignal.dayOffset}</span>
                <span className={styles.insightText}>{activeSignal.readout}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
