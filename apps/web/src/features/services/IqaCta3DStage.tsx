'use client';

import React from 'react';
import styles from './IqaCta3DStage.module.css';

interface IqaCta3DStageProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const ACCOUNT_NODES = [
  { x: 34, y: 38, secondary: false },
  { x: 74, y: 20, secondary: true },
  { x: 166, y: 20, secondary: false },
  { x: 206, y: 38, secondary: true },
  { x: 222, y: 85, secondary: false },
  { x: 206, y: 132, secondary: true },
  { x: 166, y: 150, secondary: false },
  { x: 74, y: 150, secondary: true },
  { x: 34, y: 132, secondary: false },
  { x: 18, y: 85, secondary: true },
] as const;

/**
 * Volumetric Glassmorphism 10-node Target Account Map & levitating sapphire pin
 * visual stage for Section 8 ("8. CTA" — Map 10 of my accounts).
 */
export function IqaCta3DStage({
  scrollProgress,
  reducedMotion,
}: IqaCta3DStageProps) {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  const tiltY = reducedMotion ? 0 : (clamped - 0.5) * 6;
  const shiftY = reducedMotion ? 0 : (0.5 - clamped) * 14;

  return (
    <div className={styles.stageFrame}>
      <div
        className={styles.sceneWrap}
        style={{
          transform: `translate3d(0, ${shiftY.toFixed(1)}px, 0) rotateY(${tiltY.toFixed(2)}deg)`,
        }}
      >
        <div className={styles.cobaltSphereLeft} />
        <div className={styles.cobaltSphereRight} />

        <div className={styles.floatingChipLeft}>
          <span className={styles.chipDot} />
          <span>10 Target Accounts</span>
        </div>

        <div className={styles.floatingChipRight}>
          <span className={styles.chipDot} />
          <span>Buying Group &amp; Signals</span>
        </div>

        <div className={styles.mapStageAnchor}>
          <div className={styles.floatingPinWrap}>
            <svg className={styles.pinSvg} viewBox="0 0 70 86">
              <defs>
                <linearGradient
                  id="dfIqaCtaPinGrad"
                  x1="10"
                  y1="4"
                  x2="58"
                  y2="78"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="48%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#0F295C" />
                </linearGradient>
              </defs>
              <path
                d="M35 4C18.98 4 6 16.98 6 33c0 21.75 29 48.5 29 48.5S64 54.75 64 33C64 16.98 51.02 4 35 4z"
                fill="url(#dfIqaCtaPinGrad)"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <circle cx="35" cy="33" r="11" fill="#FFFFFF" />
              <circle cx="35" cy="33" r="5" fill="#2563EB" />
            </svg>
          </div>

          <div className={styles.mapBoardGlass}>
            <div className={styles.orbitRingTrack}>
              <svg className={styles.networkSvg} viewBox="0 0 240 170">
                <defs>
                  <radialGradient id="dfIqaCtaHubGrad" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#93C5FD" />
                    <stop offset="55%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#0F295C" />
                  </radialGradient>
                </defs>

                <circle
                  cx="120"
                  cy="85"
                  r="64"
                  className={styles.orbitCircle}
                />
                <circle
                  cx="120"
                  cy="85"
                  r="38"
                  className={styles.signalBeamTrack}
                />

                {ACCOUNT_NODES.map((node, index) => (
                  <g key={index}>
                    <line
                      x1="120"
                      y1="85"
                      x2={node.x}
                      y2={node.y}
                      className={styles.signalBeamTrack}
                    />
                    <line
                      x1="120"
                      y1="85"
                      x2={node.x}
                      y2={node.y}
                      className={styles.signalBeamPulse}
                    />
                  </g>
                ))}

                <circle cx="120" cy="85" r="16" className={styles.hubRingPulse} />
                <circle cx="120" cy="85" r="11" className={styles.hubCore} />

                {ACCOUNT_NODES.map((node, index) => (
                  <circle
                    key={index}
                    cx={node.x}
                    cy={node.y}
                    r={node.secondary ? 5.5 : 6.5}
                    className={
                      node.secondary
                        ? styles.accountNodeSecondary
                        : styles.accountNodeDot
                    }
                  />
                ))}
              </svg>
            </div>

            <div className={styles.mapFooterBar}>
              <span className={styles.mapStat}>10-Account Signal Map</span>
              <span className={styles.mapStatAccent}>Zero Retainer Commit</span>
            </div>
          </div>
        </div>

        <div className={styles.pedestalWrap}>
          <div className={styles.pedestalTopRing} />
          <div className={styles.pedestalBaseRing} />
        </div>
      </div>
    </div>
  );
}
