'use client';

import { useState } from 'react';
import styles from './DataVerificationScene.module.css';

interface FishRecordNode {
  readonly id: string;
  readonly valid: boolean;
  readonly roleTag: string;
  readonly staleLabel: string;
}

const VERIFICATION_FISH: readonly FishRecordNode[] = [
  { id: 'r1', valid: true, roleTag: 'Economic Buyer', staleLabel: 'Unlabeled' },
  { id: 'r2', valid: false, roleTag: 'Bounced Email', staleLabel: 'Bounced Email' },
  { id: 'r3', valid: true, roleTag: 'Evaluator', staleLabel: 'Outdated Title' },
  { id: 'r4', valid: false, roleTag: 'Switchboard', staleLabel: 'HQ Switchboard' },
  { id: 'r5', valid: true, roleTag: 'Champion', staleLabel: 'No Role' },
];

const BEFORE_FIELDS = [
  { key: 'Contact', value: 'Jordan Ellis · Old Title' },
  { key: 'Reachability', value: 'Catch-all Email · HQ Switchboard' },
  { key: 'Buying Role', value: 'Unlabeled' },
  { key: 'Source & Check Date', value: 'Unlisted · Unknown' },
] as const;

const AFTER_FIELDS = [
  { key: 'Contact', value: 'Jordan Ellis · VP Finance (Verified)' },
  { key: 'Reachability', value: 'Direct Email & Direct-Dial Verified' },
  { key: 'Buying Role', value: 'Economic Buyer' },
  { key: 'Source & Check Date', value: 'First-Party Infrastructure · Checked Today' },
] as const;

/**
 * Interactive Prospect Data Verification hero scene: murky water clears, invalid
 * records fade out as verification sweeps across, and each valid fish receives
 * an identity tag. Users can toggle between Before and After enrichment records.
 */
export function DataVerificationScene() {
  const [mode, setMode] = useState<'before' | 'after'>('after');
  const isVerified = mode === 'after';
  const fields = isVerified ? AFTER_FIELDS : BEFORE_FIELDS;

  return (
    <figure
      id="sample-buying-group-record"
      className={styles.sceneCard}
      aria-label="Comparison showing murky unverified contacts clearing into verified buying group identity tags"
      data-testid="data-verification-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Multi-Pass Verification</span>
        <span className={styles.barHint}>
          {isVerified ? 'Cleared · 99.8% Verified Tags' : 'Murky · Raw Unchecked List'}
        </span>
      </div>

      <div className={styles.verificationStage}>
        <div
          className={styles.toggleRow}
          role="group"
          aria-label="Compare record before and after enrichment"
        >
          <button
            type="button"
            onClick={() => setMode('before')}
            aria-pressed={!isVerified}
            data-testid="verification-mode-before"
            className={`${styles.modeBtn} ${!isVerified ? styles.modeBtnActive : ''}`}
          >
            Before Enrichment
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            aria-pressed={isVerified}
            data-testid="verification-mode-after"
            className={`${styles.modeBtn} ${isVerified ? styles.modeBtnActive : ''}`}
          >
            After Enrichment
          </button>
        </div>

        <div className={styles.waterTank}>
          <div
            className={`${styles.murkyHaze} ${isVerified ? styles.murkyHazeCleared : ''}`}
            aria-hidden="true"
          />
          {isVerified && <div className={styles.sweepBeam} aria-hidden="true" />}

          <div className={styles.fishGrid}>
            {VERIFICATION_FISH.map((item) => {
              const fadeOut = isVerified && !item.valid;
              return (
                <div
                  key={item.id}
                  className={`${styles.fishRecordItem} ${
                    fadeOut ? styles.fishInvalidFaded : ''
                  } ${isVerified && item.valid ? styles.fishVerified : ''}`}
                >
                  <svg
                    width="42"
                    height="24"
                    viewBox="0 0 42 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 12C14 6 24 6 35 12C24 18 14 18 10 12Z"
                      fill={isVerified && item.valid ? '#2dd4bf' : '#64748b'}
                    />
                    <path
                      d="M11 12L4 7V17L11 12Z"
                      fill={isVerified && item.valid ? '#5eead4' : '#94a3b8'}
                    />
                  </svg>
                  {isVerified && item.valid ? (
                    <span className={styles.identityTag}>{item.roleTag}</span>
                  ) : (
                    <span className={styles.unverifiedTag}>{item.staleLabel}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={styles.compareCard}
          data-testid="verification-record-comparison"
          role="region"
          aria-label="Before and after record comparison"
        >
          <div className={styles.compareHeader}>
            <strong className={styles.compareTitle}>
              {isVerified ? 'After Enrichment Record' : 'Before Enrichment Record'}
            </strong>
            <span className={styles.compareBadge}>
              {isVerified ? 'CRM-Ready' : 'Unverified'}
            </span>
          </div>
          {fields.map((row) => (
            <div key={row.key} className={styles.compareRow}>
              <span className={styles.compareKey}>{row.key}</span>
              <span className={styles.compareVal}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
