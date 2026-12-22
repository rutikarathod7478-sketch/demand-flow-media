'use client';

import type { CSSProperties } from 'react';
import styles from './ProblemGapScene.module.css';

export type ProblemGapVariant = 'iqa' | 'pql';

export interface ProblemGapSceneProps {
  readonly variant?: ProblemGapVariant;
  readonly scrollProgress?: number;
  readonly reducedMotion?: boolean;
}

interface GapCopy {
  readonly sourceKicker: string;
  readonly sourceNote: string;
  readonly signals: readonly string[];
  readonly sinkKicker: string;
  readonly sinkNote: string;
  readonly stamp: string;
}

const COPY: Record<ProblemGapVariant, GapCopy> = {
  iqa: {
    sourceKicker: 'Buyers researching now',
    sourceNote: 'Strong intent signals — invisible to sales',
    signals: [
      'Competitor comparison',
      'Pricing page surge',
      'Hiring & tech shifts',
      'Category evaluation',
    ],
    sinkKicker: 'Sales queue',
    sinkNote: 'Weeks late · no names · no next step',
    stamp: 'Signal lost',
  },
  pql: {
    sourceKicker: 'Users getting value',
    sourceNote: 'Product usage signals — trapped in analytics',
    signals: [
      'Core workflow activated',
      'Teammates invited',
      'Premium features tested',
      'Usage milestones hit',
    ],
    sinkKicker: 'CRM',
    sinkNote: 'No usage context attached',
    stamp: 'Signal lost',
  },
};

const PARTICLE_PATH =
  'M 252 222 C 282 196, 312 198, 334 214 C 344 220, 348 224, 352 228 C 372 244, 392 236, 414 224';

/**
 * Bespoke "signal gap" illustration for the Problem section: live buying signals
 * on the left fail to cross a broken bridge and never reach the sales/CRM inbox
 * on the right. Variant-aware so IQA shows intent research and PQL shows product
 * usage events.
 */
export function ProblemGapScene({
  variant = 'iqa',
  scrollProgress = 0,
  reducedMotion = false,
}: ProblemGapSceneProps) {
  const copy = COPY[variant];
  const drift = reducedMotion
    ? 0
    : Math.max(-1, Math.min(1, Number.isFinite(scrollProgress) ? scrollProgress : 0));

  const styleVars = {
    '--df-gap-p': drift.toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.sceneCard}
      style={styleVars}
      data-testid="problem-gap-scene"
      data-variant={variant}
    >
      <svg
        viewBox="0 0 640 460"
        className={styles.sceneSvg}
        role="img"
        aria-label={`${copy.sourceKicker} signals fail to reach ${copy.sinkKicker}`}
      >
        <defs>
          <linearGradient id="df-gap-card" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#eef5ff" />
          </linearGradient>
          <linearGradient id="df-gap-card-empty" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#eef2f8" />
          </linearGradient>
          <radialGradient id="df-gap-glow-a" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="df-gap-glow-b" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fca5a5" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fca5a5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ambient glows */}
        <circle cx="150" cy="120" r="120" fill="url(#df-gap-glow-a)" />
        <circle cx="500" cy="350" r="130" fill="url(#df-gap-glow-b)" />

        {/* LEFT — live signals */}
        <g>
          <rect
            x="36"
            y="92"
            width="216"
            height="276"
            rx="22"
            fill="url(#df-gap-card)"
            stroke="#c7dbf7"
            strokeWidth="1.5"
          />
          <circle cx="66" cy="126" r="5" fill="#2dd4bf" className={styles.pulseDot} />
          <text x="80" y="131" className={styles.cardKicker} fill="#0369a1">
            {copy.sourceKicker}
          </text>
          {copy.signals.map((signal, i) => (
            <g key={signal} className={styles.signalChip} style={{ '--chip-i': i } as CSSProperties}>
              <rect
                x="56"
                y={168 + i * 52}
                width="176"
                height="38"
                rx="19"
                fill="#e0f2fe"
                stroke="#bae6fd"
                strokeWidth="1"
              />
              <circle cx="76" cy={187 + i * 52} r="5" fill="#38bdf8" />
              <text x="92" y={192 + i * 52} className={styles.chipText} fill="#0c4a6e">
                {signal}
              </text>
            </g>
          ))}
          <text x="56" y="344" className={styles.cardNote} fill="#64748b">
            {copy.sourceNote}
          </text>
        </g>

        {/* BRIDGE — dashed path that breaks mid-way */}
        <g className={styles.bridge}>
          <path
            d="M 252 214 C 278 192, 300 194, 322 208"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />
          <path
            d="M 352 226 C 376 242, 394 232, 416 220"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            strokeLinecap="round"
          />
          {/* crack marker at the gap */}
          <g transform="translate(337 216)">
            <path
              d="M 0 -8 L 5 0 L 0 8"
              fill="none"
              stroke="#f97316"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 8 -6 L 12 2"
              fill="none"
              stroke="#f97316"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* travelling signal particles — only when motion is allowed */}
        {!reducedMotion && (
          <g className={styles.particles}>
            {[0, 1, 2].map((i) => (
              <circle key={i} r="5.5" fill="#38bdf8" opacity="0">
                <animateMotion
                  dur="3.4s"
                  begin={`${-i * 1.15}s`}
                  repeatCount="indefinite"
                  path={PARTICLE_PATH}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.06;0.4;0.52;1"
                  dur="3.4s"
                  begin={`${-i * 1.15}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>
        )}

        {/* RIGHT — sales / CRM inbox that stays empty */}
        <g>
          <rect
            x="392"
            y="92"
            width="212"
            height="276"
            rx="22"
            fill="url(#df-gap-card-empty)"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <circle cx="422" cy="126" r="5" fill="#94a3b8" />
          <text x="436" y="131" className={styles.cardKicker} fill="#475569">
            {copy.sinkKicker}
          </text>

          {/* empty inbox rows */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="418" cy={176 + i * 46} r="9" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 3" />
              <rect
                x="436"
                y={168 + i * 46}
                width="140"
                height="12"
                rx="6"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
            </g>
          ))}

          <text x="412" y="344" className={styles.cardNote} fill="#94a3b8">
            {copy.sinkNote}
          </text>

          {/* LOST stamp */}
          <g transform="translate(452 306) rotate(-8)">
            <rect
              x="-46"
              y="-17"
              width="112"
              height="34"
              rx="8"
              fill="#fff7ed"
              stroke="#fdba74"
              strokeWidth="1.6"
            />
            <text
              x="10"
              y="6"
              textAnchor="middle"
              className={styles.stampText}
              fill="#c2410c"
            >
              {copy.stamp}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
