'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './IqaSonarScene.module.css';

interface SonarSchoolConfig {
  readonly id: string;
  readonly accountTier: string;
  readonly signalStrength: number;
  readonly sweepAzimuthDeg: number;
  readonly leftPercent: number;
  readonly topPercent: number;
  readonly roles: string;
  readonly topics: string;
}

const SONAR_SCHOOLS: readonly SonarSchoolConfig[] = [
  {
    id: 'school-enterprise-cloud',
    accountTier: 'Enterprise Cloud Platform',
    signalStrength: 96,
    sweepAzimuthDeg: 28,
    leftPercent: 25,
    topPercent: 54,
    roles: 'VP Demand Gen, CIO, InfoSec Lead',
    topics: 'Competitor Comparison, Pricing Page, SOC2 Readiness',
  },
  {
    id: 'school-midmarket-saas',
    accountTier: 'Mid-Market SaaS Suite',
    signalStrength: 91,
    sweepAzimuthDeg: 74,
    leftPercent: 48,
    topPercent: 72,
    roles: 'CRO, VP RevOps, Marketing Ops Lead',
    topics: 'Category Evaluation, CRM Integration, Hiring Surge',
  },
  {
    id: 'school-global-fintech',
    accountTier: 'Global FinTech Infrastructure',
    signalStrength: 84,
    sweepAzimuthDeg: 118,
    leftPercent: 74,
    topPercent: 52,
    roles: 'Head of Growth, VP Finance, IT Architect',
    topics: 'Stack Migration, Multi-Region ABM, Vendor Shortlist',
  },
  {
    id: 'school-ai-platform',
    accountTier: 'Enterprise Data & AI Vendor',
    signalStrength: 76,
    sweepAzimuthDeg: 146,
    leftPercent: 77,
    topPercent: 77,
    roles: 'Director Pipeline, Technical Evaluator',
    topics: 'Research Topics, Product Benchmarks',
  },
] as const;

const FISH_OFFSETS = [
  { x: 0, y: 0, scale: 1 },
  { x: -16, y: -9, scale: 0.78 },
  { x: 16, y: -7, scale: 0.82 },
  { x: -10, y: 10, scale: 0.72 },
  { x: 14, y: 11, scale: 0.85 },
] as const;

/**
 * Interactive IQA hero scene: surface vessel on dark water with an oscillating sonar sweep
 * illuminating underwater schools of fish (in-market accounts). Hover/focus a school to inspect
 * its buying roles and active research topics.
 */
export function IqaSonarScene() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(SONAR_SCHOOLS[0]!.id);
  const [sweepDeg, setSweepDeg] = useState<number>(28);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsedSec = (now - start) / 1000;
      // Smooth back-and-forth sector sonar scan across 18° .. 162° below the boat
      const wave = (Math.sin(elapsedSec * 1.15 - Math.PI / 2) + 1) / 2;
      setSweepDeg(18 + wave * 144);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const activeSchool =
    SONAR_SCHOOLS.find((school) => school.id === selectedId) ?? SONAR_SCHOOLS[0]!;

  return (
    <figure
      className={styles.sceneCard}
      aria-label="Boat sonar sweep illuminating underwater account schools with buying roles and topics"
      data-testid="iqa-sonar-scene"
    >
      <div className={styles.skyLayer}>
        <span className={styles.horizonTag}>Surface: 1 Form Fill</span>
        <span className={styles.subsurfaceTag}>Below Surface: Full Buying Group</span>
      </div>

      {/* Minimalist Survey Boat Floating at the Waterline */}
      <div className={styles.boatWrapper} aria-hidden="true">
        <svg width="108" height="38" viewBox="0 0 108 38" fill="none">
          <path d="M12 24H96L86 35H22L12 24Z" fill="#E2E8F0" />
          <path d="M32 14H70L76 24H28L32 14Z" fill="#FFFFFF" />
          <rect x="46" y="5" width="4" height="9" rx="2" fill="#38BDF8" />
          <circle cx="48" cy="5" r="3" fill="#7DD3FC" />
        </svg>
      </div>

      {/* Dark Ocean Sonar Depth Arena */}
      <div className={styles.darkWater}>
        <div className={styles.waterlineHighlight} aria-hidden="true" />

        {/* Concentric Underwater Range Arcs */}
        <span className={styles.sonarRing1} aria-hidden="true" />
        <span className={styles.sonarRing2} aria-hidden="true" />
        <span className={styles.sonarRing3} aria-hidden="true" />

        {/* Live Sweeping Sonar Beam Rotating Directly Under the Boat */}
        <div
          className={styles.sonarBeamPivot}
          style={{
            transform: `translate(-50%, 0) rotate(${Number((sweepDeg - 90).toFixed(1))}deg)`,
          }}
          aria-hidden="true"
        >
          <div className={styles.sonarBeamCone} />
          <div className={styles.sonarBeamLine} />
        </div>

        {/* Interactive Schools of Fish Revealed by the Sonar Sweep */}
        {SONAR_SCHOOLS.map((school, idx) => {
          const isSelected = school.id === selectedId;
          const beamDist = Math.abs(sweepDeg - school.sweepAzimuthDeg);
          const pingHit = Math.max(0, 1 - beamDist / 34);
          const signalFactor = (school.signalStrength - 60) / 40;
          const glowStrength = isSelected
            ? 1
            : Math.min(0.98, 0.34 + pingHit * (0.45 + signalFactor * 0.25));

          return (
            <button
              key={school.id}
              type="button"
              className={`${styles.schoolButton} ${
                isSelected ? styles.schoolButtonActive : ''
              }`}
              style={{
                left: `${school.leftPercent}%`,
                top: `${school.topPercent}%`,
                opacity: Number(glowStrength.toFixed(2)),
              }}
              onMouseEnter={() => setSelectedId(school.id)}
              onFocus={() => setSelectedId(school.id)}
              onClick={() => setSelectedId(school.id)}
              aria-label={`Inspect ${school.accountTier}: Signal score ${school.signalStrength}, roles ${school.roles}`}
              aria-pressed={isSelected}
              data-testid={`sonar-school-${idx}`}
            >
              <span className={styles.schoolHalo} aria-hidden="true" />
              <svg
                width="68"
                height="44"
                viewBox="-28 -20 56 40"
                fill="none"
                aria-hidden="true"
                className={styles.schoolFishCluster}
              >
                {FISH_OFFSETS.map((fish, fIdx) => (
                  <g
                    key={fIdx}
                    transform={`translate(${fish.x}, ${fish.y}) scale(${fish.scale})`}
                  >
                    <path
                      d="M-7 0C-3 -3.6 3 -3.6 7 0C3 3.6 -3 3.6 -7 0ZM-10 -2.6L-6.5 0L-10 2.6Z"
                      fill={isSelected ? '#67E8F9' : '#BAE6FD'}
                    />
                  </g>
                ))}
              </svg>
              <span className={styles.schoolScorePill}>{school.signalStrength}</span>
            </button>
          );
        })}

        {/* Hover / Selection Readout Panel Showing Buying Roles & Researched Topics */}
        <figcaption
          className={styles.inspectorPanel}
          data-testid="sonar-school-inspector"
        >
          <div className={styles.inspectorHeader}>
            <strong className={styles.inspectorAccount}>
              {activeSchool.accountTier}
            </strong>
            <span className={styles.inspectorScore}>
              Signal {activeSchool.signalStrength}/100
            </span>
          </div>
          <p className={styles.inspectorLine}>
            <span className={styles.inspectorKey}>Buying Roles:</span>{' '}
            <span>{activeSchool.roles}</span>
          </p>
          <p className={styles.inspectorLine}>
            <span className={styles.inspectorKey}>Topics:</span>{' '}
            <span>{activeSchool.topics}</span>
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
