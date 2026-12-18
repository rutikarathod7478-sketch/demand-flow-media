'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './SboSignalScene.module.css';

type OutboundMode = 'signal' | 'static';

const SIGNAL_BEATS = [
  {
    id: 'rising',
    label: '01 · Account Signals Line Up',
    fishTopPercent: 48,
    beamVisible: false,
    rippleActive: false,
    onDeckMeeting: false,
    summary: 'Funding + new VP hire align with ICP -> executive moves toward surface.',
  },
  {
    id: 'light-cast',
    label: '02 · Light Cast & Calendar Ripple',
    fishTopPercent: 25,
    beamVisible: true,
    rippleActive: true,
    onDeckMeeting: false,
    summary:
      'Trigger-led message opens -> ripple converts into a confirmed calendar invite.',
  },
  {
    id: 'deck-meeting',
    label: '03 · Qualified Executive Meeting on Deck',
    fishTopPercent: 22,
    beamVisible: true,
    rippleActive: true,
    onDeckMeeting: true,
    summary:
      'Both stakeholders meet on deck with full trigger brief approved against criteria.',
  },
] as const;

/**
 * Interactive SBO hero visual: toggles between unfocused static-list cadences and
 * signal-timed outreach where a fish rises toward the surface, receives a focused line
 * of light, ripples into a calendar invite, and brings two executives together on deck.
 */
export function SboSignalScene() {
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<OutboundMode>('signal');
  const [beatIdx, setBeatIdx] = useState<number>(2);

  useEffect(() => {
    if (mode !== 'signal' || reducedMotion) return;
    const timer = window.setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % SIGNAL_BEATS.length);
    }, 2400);
    return () => {
      window.clearInterval(timer);
    };
  }, [mode, reducedMotion]);

  const activeBeat = SIGNAL_BEATS[beatIdx] ?? SIGNAL_BEATS[2];
  const isSignalMode = mode === 'signal';

  return (
    <figure
      className={styles.sceneCard}
      aria-label="Interactive comparison between Static List outbound and Signal Timing outbound"
      data-testid="sbo-signal-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.modeLabel}>Timing Comparison</span>
        <div
          className={styles.toggleGroup}
          role="group"
          aria-label="Compare outbound timing"
        >
          <button
            type="button"
            className={`${styles.toggleBtn} ${
              !isSignalMode ? styles.toggleBtnActive : ''
            }`}
            onClick={() => setMode('static')}
            aria-pressed={!isSignalMode}
            data-testid="sbo-mode-static"
          >
            Static List
          </button>
          <button
            type="button"
            className={`${styles.toggleBtn} ${
              isSignalMode ? styles.toggleBtnActive : ''
            }`}
            onClick={() => {
              setMode('signal');
              setBeatIdx(2);
            }}
            aria-pressed={isSignalMode}
            data-testid="sbo-mode-signal"
          >
            Signal Timing
          </button>
        </div>
      </div>

      {/* Surface Vessel & Executive Meeting Deck */}
      <div className={styles.deckStage}>
        <div className={styles.deckStatusRow}>
          <span className={styles.invitePill}>
            {isSignalMode
              ? activeBeat.onDeckMeeting
                ? 'Calendar Invite · On-Deck Meeting Confirmed'
                : 'Ripple -> Calendar Invite Queued'
              : 'No Trigger · Unanswered Calendar Sequence'}
          </span>
        </div>

        <div className={styles.deckBoatSilhouette} aria-hidden="true">
          <svg width="160" height="58" viewBox="0 0 160 58" fill="none">
            {/* Hull & Deck */}
            <path d="M16 40H144L130 56H30L16 40Z" fill="#0B2444" />
            <rect x="34" y="34" width="92" height="6" rx="3" fill="#1E3A5F" />
            {/* Left Stakeholder & Right Executive Meeting on Deck */}
            {isSignalMode && activeBeat.onDeckMeeting ? (
              <g>
                <circle cx="64" cy="18" r="5.5" fill="#0284C7" />
                <path d="M56 34C56 27.5 72 27.5 72 34H56Z" fill="#0B63CE" />
                <circle cx="96" cy="18" r="5.5" fill="#0D9488" />
                <path d="M88 34C88 27.5 104 27.5 104 34H88Z" fill="#14B8A6" />
                <path
                  d="M72 23H88"
                  stroke="#0284C7"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
              </g>
            ) : (
              <g>
                <circle cx="80" cy="19" r="5" fill="#64748B" />
                <path d="M72 34C72 28 88 28 88 34H72Z" fill="#475569" />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Subsurface Water & Signal Beam */}
      <div className={styles.darkWater}>
        <div className={styles.waterlineSurface} aria-hidden="true" />

        {isSignalMode && activeBeat.rippleActive && (
          <div className={styles.surfaceRipple} aria-hidden="true" />
        )}

        {isSignalMode ? (
          <div
            className={styles.lightBeam}
            style={{ opacity: activeBeat.beamVisible ? 1 : 0 }}
            aria-hidden="true"
          />
        ) : (
          <div className={styles.blindStaticLines} aria-hidden="true">
            <span className={styles.blindStaticLine} />
            <span className={styles.blindStaticLine} />
            <span className={styles.blindStaticLine} />
            <span className={styles.blindStaticLine} />
          </div>
        )}

        <div
          className={styles.risingFishWrap}
          style={{
            top: isSignalMode ? `${activeBeat.fishTopPercent}%` : '56%',
            opacity: isSignalMode ? 1 : 0.45,
          }}
          aria-hidden="true"
        >
          <svg width="50" height="28" viewBox="0 0 50 28" fill="none">
            <path
              d="M12 14C19 5.5 34 5.5 44 14C34 22.5 19 22.5 12 14Z"
              fill={isSignalMode ? '#5EEAD4' : '#64748B'}
            />
            <path d="M5 7L14 14L5 21V7Z" fill={isSignalMode ? '#38BDF8' : '#475569'} />
            <circle cx="36" cy="12" r="1.8" fill="#041022" />
          </svg>
        </div>

        <figcaption className={styles.inspectorCard} data-testid="sbo-scene-inspector">
          <div className={styles.inspectorTop}>
            <strong className={styles.inspectorTitle}>
              {isSignalMode ? activeBeat.label : 'Static List Cadence (No Signal)'}
            </strong>
            <span className={styles.inspectorBadge}>
              {isSignalMode ? 'Signal-Timed' : 'Calendar Only'}
            </span>
          </div>
          <p className={styles.inspectorLine}>
            <span className={styles.inspectorKey}>Approach:</span>{' '}
            <span>
              {isSignalMode
                ? activeBeat.summary
                : 'Blind lines cast to generic titles before any buying change occurs.'}
            </span>
          </p>
          <p className={styles.inspectorLine}>
            <span className={styles.inspectorKey}>Sales Outcome:</span>{' '}
            <span>
              {isSignalMode
                ? 'Executive accepts meeting opened around the exact account change.'
                : 'Executives ignore generic copy or decline calls with no relevant need.'}
            </span>
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
