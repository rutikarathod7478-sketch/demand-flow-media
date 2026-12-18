'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './PqlReefScene.module.css';

interface ReefMilestoneConfig {
  readonly id: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly glowPercent: number;
  readonly leftPercent: number;
  readonly topPercent: number;
  readonly usageSignal: string;
  readonly salesReceives: string;
}

const REEF_MILESTONES: readonly ReefMilestoneConfig[] = [
  {
    id: 'milestone-activation',
    shortLabel: '01 · Activation',
    title: 'Core Workflow Activated',
    glowPercent: 52,
    leftPercent: 18,
    topPercent: 34,
    usageSignal: 'Workspace created + first live project configured',
    salesReceives: 'Company ICP Fit (Tier 1) + User Role + Activation Timestamp',
  },
  {
    id: 'milestone-invites',
    shortLabel: '02 · Team Invites',
    title: 'Multi-User Team Invites',
    glowPercent: 70,
    leftPercent: 40,
    topPercent: 52,
    usageSignal: '4 teammates invited across Engineering & Ops',
    salesReceives: 'Active Users List + Department Rollup + Adoption Velocity',
  },
  {
    id: 'milestone-premium',
    shortLabel: '03 · Premium Use',
    title: 'Premium Feature Usage',
    glowPercent: 86,
    leftPercent: 64,
    topPercent: 32,
    usageSignal: 'Enterprise SSO & Audit Log tested twice this week',
    salesReceives: 'Specific Features Tested + Intent Topics + Recommended First Pitch',
  },
  {
    id: 'milestone-fit-intent',
    shortLabel: '04 · Fit + Intent',
    title: 'Scored PQL Routed to CRM',
    glowPercent: 100,
    leftPercent: 83,
    topPercent: 50,
    usageSignal: 'Product usage + ICP fit + Pricing page surge aligned',
    salesReceives: 'Composite PQL Score (94/100) + AE Routing Queue + Usage Brief',
  },
] as const;

/**
 * Interactive PQL hero visual: a fish explores deeper into your reef, growing brighter at each
 * usage milestone and illuminating visited coral zones. Tap a milestone to see what sales receives.
 */
export function PqlReefScene() {
  const reducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [userLocked, setUserLocked] = useState(false);

  useEffect(() => {
    if (reducedMotion || userLocked) return;

    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % REEF_MILESTONES.length);
    }, 2600);

    return () => {
      window.clearInterval(timer);
    };
  }, [reducedMotion, userLocked]);

  const activeMilestone = REEF_MILESTONES[selectedIdx] ?? REEF_MILESTONES[0]!;
  const glowRatio = activeMilestone.glowPercent / 100;

  return (
    <figure
      className={styles.reefCard}
      aria-label="Interactive reef showing a fish glowing brighter at each product milestone. Tap a milestone to see what sales receives."
      data-testid="pql-reef-scene"
    >
      <div className={styles.reefHeaderBar}>
        <span className={styles.reefTitlePill}>Reef Exploration · Usage Milestones</span>
        <span className={styles.reefGlowBadge}>
          Signal Glow: {activeMilestone.glowPercent}%
        </span>
      </div>

      <div className={styles.reefArena}>
        <svg
          viewBox="0 0 400 220"
          fill="none"
          className={styles.reefPathSvg}
          aria-hidden="true"
        >
          <path
            d="M 55 82 C 110 82, 118 134, 160 134 C 210 134, 212 78, 256 78 C 302 78, 304 128, 342 128"
            stroke="rgba(94, 234, 212, 0.36)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
          />
        </svg>

        {REEF_MILESTONES.map((milestone, idx) => {
          const isVisited = idx <= selectedIdx;
          const isActive = idx === selectedIdx;

          return (
            <div key={milestone.id}>
              <div
                className={styles.coralGlowZone}
                style={{
                  left: `${milestone.leftPercent}%`,
                  top: `${milestone.topPercent}%`,
                  opacity: isActive ? 1 : isVisited ? 0.55 : 0.16,
                  transform: `translate(-50%, -50%) scale(${isActive ? 1.18 : 0.9})`,
                }}
                aria-hidden="true"
              />
              <button
                type="button"
                className={`${styles.milestoneBtn} ${
                  isVisited ? styles.milestoneBtnVisited : ''
                } ${isActive ? styles.milestoneBtnActive : ''}`}
                style={{
                  left: `${milestone.leftPercent}%`,
                  top: `${milestone.topPercent}%`,
                }}
                onClick={() => {
                  setUserLocked(true);
                  setSelectedIdx(idx);
                }}
                onFocus={() => {
                  setUserLocked(true);
                  setSelectedIdx(idx);
                }}
                aria-pressed={isActive}
                aria-label={`${milestone.shortLabel}: ${milestone.title}`}
                data-testid={`pql-milestone-${idx}`}
              >
                <span className={styles.milestoneDot} aria-hidden="true" />
                <span className={styles.milestoneLabel}>{milestone.shortLabel}</span>
              </button>
            </div>
          );
        })}

        {/* Fish Swimming From Reef Milestone to Milestone, Glowing Brighter With Depth */}
        <div
          className={styles.reefFishWrap}
          style={{
            left: `${activeMilestone.leftPercent}%`,
            top: `${Math.max(12, activeMilestone.topPercent - 15)}%`,
            filter: `drop-shadow(0 0 ${Math.round(8 + glowRatio * 14)}px rgba(94, 234, 212, ${Number((0.45 + glowRatio * 0.5).toFixed(2))}))`,
          }}
          aria-hidden="true"
        >
          <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
            <path
              d="M11 12C17 4.5 29 4.5 38 12C29 19.5 17 19.5 11 12Z"
              fill={glowRatio > 0.75 ? '#5EEAD4' : '#7DD3FC'}
            />
            <path d="M4 6L12 12L4 18V6Z" fill="#38BDF8" />
            <circle cx="31" cy="10.5" r="1.6" fill="#041225" />
          </svg>
        </div>

        <figcaption
          className={styles.inspectorCard}
          data-testid="pql-milestone-inspector"
        >
          <div className={styles.inspectorTop}>
            <strong className={styles.inspectorHeading}>{activeMilestone.title}</strong>
            <span className={styles.inspectorBrightness}>
              Fish Brightness {activeMilestone.glowPercent}%
            </span>
          </div>
          <p className={styles.inspectorRow}>
            <span className={styles.inspectorKey}>Product Activity:</span>{' '}
            <span>{activeMilestone.usageSignal}</span>
          </p>
          <p className={styles.inspectorRow}>
            <span className={styles.inspectorKey}>What Sales Receives:</span>{' '}
            <span>{activeMilestone.salesReceives}</span>
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
