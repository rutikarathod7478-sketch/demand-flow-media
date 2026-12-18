'use client';

import React from 'react';
import styles from './IqaWhatYouGet3DStage.module.css';

export interface IqaDeliverableAccountPreview {
  readonly id: string;
  readonly label: string;
  readonly roles: string;
  readonly topics: string;
}

interface IqaWhatYouGet3DStageProps {
  scrollProgress: number;
  reducedMotion: boolean;
  activeAccount: IqaDeliverableAccountPreview;
  activeIndex: number;
}

const SCORE_BY_INDEX = [96, 98, 94, 92] as const;

const ROLE_TIERS = ['Buyer', 'Champion', 'Ops'] as const;

function parseCommaItems(value: string, maxItems: number): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, maxItems);
}

/**
 * Interactive 3D Glassmorphism Account Brief & Buying Group Map preview
 * synced with the selected in-market account in Section 4 ("What you get").
 */
export function IqaWhatYouGet3DStage({
  scrollProgress,
  reducedMotion,
  activeAccount,
  activeIndex,
}: IqaWhatYouGet3DStageProps) {
  const safeIndex = Math.max(0, Math.min(SCORE_BY_INDEX.length - 1, activeIndex));
  const rankNumber = `0${safeIndex + 1}`;
  const fitScore = SCORE_BY_INDEX[safeIndex];
  const roles = parseCommaItems(activeAccount.roles, 3);
  const topics = parseCommaItems(activeAccount.topics, 3);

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

        <div className={styles.floatingBadgeTop}>
          <span className={styles.badgeIcon}>✓</span>
          <span>99.8% Verified Contacts</span>
        </div>

        <div className={styles.floatingBadgeBottom}>
          <span className={styles.badgeIcon}>↗</span>
          <span>Native CRM Brief</span>
        </div>

        <div className={styles.briefGlassCard}>
          <div className={styles.briefTopBar}>
            <div className={styles.accountIdentity}>
              <span className={styles.rankBadge}>#{rankNumber}</span>
              <div className={styles.accountTitleGroup}>
                <span className={styles.accountEyebrow}>IQA Account Brief</span>
                <span className={styles.accountName}>{activeAccount.label}</span>
              </div>
            </div>

            <span className={styles.inMarketPill}>
              <span className={styles.pulseDot} />
              In-Market
            </span>
          </div>

          <div className={styles.buyingGroupPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Buying Group Map</span>
              <span className={styles.panelSub}>
                {roles.length} Verified Stakeholders
              </span>
            </div>

            <div className={styles.graphStage}>
              <svg
                className={styles.graphWires}
                viewBox="0 0 360 36"
                preserveAspectRatio="none"
              >
                <path
                  d="M180 4 C 180 18, 60 14, 60 34"
                  className={styles.wireTrack}
                />
                <path
                  d="M180 4 L 180 34"
                  className={styles.wireTrack}
                />
                <path
                  d="M180 4 C 180 18, 300 14, 300 34"
                  className={styles.wireTrack}
                />

                <path
                  d="M180 4 C 180 18, 60 14, 60 34"
                  className={styles.wirePulse}
                />
                <path
                  d="M180 4 L 180 34"
                  className={styles.wirePulse}
                />
                <path
                  d="M180 4 C 180 18, 300 14, 300 34"
                  className={styles.wirePulse}
                />

                <circle cx="180" cy="5" r="4" fill="#2563EB" />
                <circle cx="60" cy="33" r="3.5" fill="#38BDF8" />
                <circle cx="180" cy="33" r="3.5" fill="#38BDF8" />
                <circle cx="300" cy="33" r="3.5" fill="#38BDF8" />
              </svg>

              <div className={styles.roleRow}>
                {roles.map((role, idx) => (
                  <div key={role} className={styles.roleNode}>
                    <span className={styles.roleTag}>
                      {ROLE_TIERS[idx] ?? 'Member'}
                    </span>
                    <span className={styles.roleLabel}>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.topicSection}>
            {topics.map((topic) => (
              <span key={topic} className={styles.topicChip}>
                {topic}
              </span>
            ))}
          </div>

          <div className={styles.briefFooter}>
            <div className={styles.scoreBlock}>
              <div className={styles.scoreMeta}>
                <span>Signal Strength &amp; ICP Fit</span>
                <span className={styles.scoreValue}>{fitScore}%</span>
              </div>
              <div className={styles.meterTrack}>
                <div
                  className={styles.meterFill}
                  style={{ width: `${fitScore}%` }}
                />
              </div>
            </div>

            <span className={styles.crmPill}>First Move Ready</span>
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
