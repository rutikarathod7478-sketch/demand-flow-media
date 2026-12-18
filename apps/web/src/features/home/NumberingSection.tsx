'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useId, useState } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './NumberingSection.module.css';

type MetricIconName = 'profiles' | 'accuracy' | 'turnaround' | 'lift';

interface BenchmarkNumber {
  code: string;
  value: string;
  label: string;
  note: string;
  spotlightTag: string;
  fillRatio: number;
  icon: MetricIconName;
}

/**
 * Sample B2B demand generation benchmark metrics for homepage layout review.
 * Replace with audited production performance numbers once approved.
 */
const SAMPLE_BENCHMARKS: readonly BenchmarkNumber[] = [
  {
    code: '01',
    value: '80.2M+',
    label: 'Verified Business Professionals',
    note: 'With direct-dial phone and verified email reach.',
    spotlightTag: 'Verified Professionals',
    fillRatio: 0.92,
    icon: 'profiles',
  },
  {
    code: '02',
    value: '25.1M+',
    label: 'Enterprise Target Accounts',
    note: 'With active buying committees across 11 verticals.',
    spotlightTag: 'Target Accounts',
    fillRatio: 0.88,
    icon: 'accuracy',
  },
  {
    code: '03',
    value: '105+',
    label: 'Countries and Territories',
    note: 'With 37 high-density priority markets mapped.',
    spotlightTag: 'Global Footprint',
    fillRatio: 0.86,
    icon: 'turnaround',
  },
  {
    code: '04',
    value: '82%',
    label: 'CXO and VP Authority',
    note: 'Decision-makers with direct budget signing power.',
    spotlightTag: 'Executive Reach',
    fillRatio: 0.82,
    icon: 'lift',
  },
];

function MetricIcon({ icon }: { icon: MetricIconName }) {
  if (icon === 'profiles') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M3 20C3 16.9 5.7 15 9 15C12.3 15 15 16.9 15 20"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M16.5 6.5C18.1 7 19.2 8.4 19.2 10.1C19.2 11.7 18.1 13.1 16.5 13.6"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === 'accuracy') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L19 6V11.5C19 16.2 15.9 20.1 12 21.5C8.1 20.1 5 16.2 5 11.5V6L12 3Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11.2 14.4L15.5 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === 'turnaround') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M12 7.5V12.2L15.2 14"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 17L9.5 11.5L13.5 15.2L20 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7.5H20V12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const GAUGE_RADIUS = 56;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

export function NumberingSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const gradId = useId();
  const activeMetric = SAMPLE_BENCHMARKS[activeIndex] ?? SAMPLE_BENCHMARKS[0]!;
  const strokeDashoffset = GAUGE_CIRCUMFERENCE * (1 - activeMetric.fillRatio);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.numberingSection}
        aria-labelledby="numbering-heading"
        data-testid="numbering-section"
      >
        <HomeIqaSectionBackdrop variant="waveB" />

        <div className={styles.inner}>
          {/* Top Editorial Bar */}
          <div className={styles.headerRow}>
            <div className={styles.headerCopy}>
              <p className={styles.kicker}>Global Audience Data</p>
              <h2 id="numbering-heading" className={styles.heading}>
                Decision-Maker Coverage Across 105+ Countries.
              </h2>
            </div>

            <div className={styles.headerAside}>
              <p className={styles.disclaimer}>
                Real-time B2B geographic intelligence supporting high-intent pipeline
                growth, continuously refreshed through multi-pass data validation.
              </p>
              <Link href="/contact-us" className={styles.ctaPillLink}>
                <span>Request Custom Audience Breakdown</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Wide Frosted Crystal-Glass Telemetry Console */}
          <motion.div
            className={styles.telemetryConsole}
            aria-live="polite"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.36 }}
          >
            <div className={styles.gaugeOrbWrap}>
              <svg className={styles.gaugeSvg} viewBox="0 0 132 132" aria-hidden="true">
                <defs>
                  <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="55%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#0f295c" />
                  </linearGradient>
                </defs>
                <circle
                  className={styles.gaugeOrbitOuter}
                  cx="66"
                  cy="66"
                  r="63"
                />
                <circle
                  className={styles.gaugeTrack}
                  cx="66"
                  cy="66"
                  r={GAUGE_RADIUS}
                />
                <circle
                  className={styles.gaugeProgress}
                  cx="66"
                  cy="66"
                  r={GAUGE_RADIUS}
                  stroke={`url(#${gradId})`}
                  strokeDasharray={GAUGE_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>

              <div className={styles.gaugeCenter}>
                <span className={styles.gaugeCode}>{activeMetric.code}</span>
                <span className={styles.gaugeMetric}>{activeMetric.value}</span>
              </div>
            </div>

            <div className={styles.consoleDetails}>
              <div className={styles.consoleTagRow}>
                <span className={styles.consoleTag}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  {activeMetric.spotlightTag}
                </span>
                <span className={styles.consoleCounterBadge}>
                  Metric {activeMetric.code} / 0{SAMPLE_BENCHMARKS.length}
                </span>
              </div>

              <h3 className={styles.consoleTitle}>{activeMetric.label}</h3>
              <p className={styles.consoleCopy}>{activeMetric.note}</p>

              <div className={styles.consoleScaleRow} aria-hidden="true">
                <div className={styles.scaleTrack}>
                  <span
                    className={styles.scaleFill}
                    style={{ width: `${Math.round(activeMetric.fillRatio * 100)}%` }}
                  />
                </div>
                <span className={styles.scaleReadout}>
                  {Math.round(activeMetric.fillRatio * 100)}% Verified Depth
                </span>
              </div>
            </div>
          </motion.div>

          {/* 4-Column Frosted Glass Counter Dock */}
          <div className={styles.counterDock}>
            {SAMPLE_BENCHMARKS.map((stat, idx) => {
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={stat.code}
                  type="button"
                  aria-pressed={isSelected}
                  className={`${styles.dockTab} ${
                    isSelected ? styles.dockTabActive : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className={styles.cardWatermark} aria-hidden="true">
                    {stat.code}
                  </span>

                  <div className={styles.dockTopRow}>
                    <span className={styles.dockIndex}>{stat.code}</span>
                    <span className={styles.dockIconWrap} aria-hidden="true">
                      <MetricIcon icon={stat.icon} />
                    </span>
                  </div>

                  <div className={styles.dockValueRow}>
                    <p className={styles.dockValue}>{stat.value}</p>
                    <span className={styles.dockPctPill} aria-hidden="true">
                      {Math.round(stat.fillRatio * 100)}%
                    </span>
                  </div>
                  <h3 className={styles.dockLabel}>{stat.label}</h3>
                  <p className={styles.dockNote}>{stat.note}</p>

                  <div className={styles.dockBottomBar} aria-hidden="true">
                    <span
                      className={styles.dockBottomFill}
                      style={{
                        transform: `scaleX(${isSelected ? 1 : stat.fillRatio * 0.52})`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
