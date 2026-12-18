'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './SalHandoffScene.module.css';

const ACCEPTANCE_CHECKS = ['Fit', 'Signal', 'Buying Group'] as const;

const SAMPLE_CRM_FIELDS = [
  { key: 'Signal Source', value: 'Competitor Comparison + Pricing Page' },
  { key: 'Buying Group', value: 'CRO, VP RevOps, IT Lead (Verified)' },
  { key: 'Suggested First Move', value: 'Open with procurement & rollout benchmark' },
  { key: 'CRM Routing', value: 'Salesforce / HubSpot · Assigned Owner' },
] as const;

/**
 * Interactive SAL handoff hero scene: the boat crew passes a tagged crate to the
 * sales team on the dock after each acceptance check stamps the tag. Clicking the
 * crate tag opens the sample CRM record.
 */
export function SalHandoffScene() {
  const reducedMotion = useReducedMotion();
  const [stampedCount, setStampedCount] = useState<number>(3);
  const [recordOpen, setRecordOpen] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion) {
      setStampedCount(3);
      return;
    }

    let step = 0;
    setStampedCount(1);
    const timer = window.setInterval(() => {
      step = (step + 1) % 4;
      setStampedCount(step === 0 ? 1 : step);
    }, 1500);

    return () => {
      window.clearInterval(timer);
    };
  }, [reducedMotion]);

  const allStamped = stampedCount >= ACCEPTANCE_CHECKS.length;

  return (
    <figure
      id="sal-sample-record"
      className={styles.sceneCard}
      aria-label="Boat crew stamping acceptance checks on a tagged crate before handing it to sales on the dock"
      data-testid="sal-handoff-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Boat Crew &rarr; Sales Dock</span>
        <span className={styles.barHint}>
          {allStamped ? 'All Checks Stamped · Ready on Dock' : 'Stamping SAL Criteria'}
        </span>
      </div>

      <div className={styles.handoffStage}>
        <div className={styles.checksStrip} aria-label="SAL Acceptance Checks">
          {ACCEPTANCE_CHECKS.map((label, idx) => {
            const isStamped = idx < stampedCount;
            return (
              <span
                key={label}
                className={`${styles.checkStamp} ${
                  isStamped ? styles.checkStampStamped : ''
                }`}
              >
                <span aria-hidden="true">{isStamped ? '✓' : '·'}</span>
                <span>{label}</span>
              </span>
            );
          })}
        </div>

        <div className={styles.dockTransferRow}>
          <div className={styles.boatZone} aria-hidden="true">
            <svg width="88" height="48" viewBox="0 0 88 48" fill="none">
              <path d="M8 32H80L70 44H18L8 32Z" fill="#1E3A5F" />
              <circle cx="44" cy="18" r="5" fill="#7DD3FC" />
              <path d="M36 32C36 25.5 52 25.5 52 32H36Z" fill="#38BDF8" />
            </svg>
            <span className={styles.zoneCaption}>Crew</span>
          </div>

          <div
            className={styles.crateSlot}
            style={{
              transform: allStamped ? 'translateX(14px)' : 'translateX(-14px)',
            }}
          >
            <button
              type="button"
              className={`${styles.crateTagBtn} ${
                recordOpen ? styles.crateTagBtnOpen : ''
              }`}
              onClick={() => setRecordOpen((prev) => !prev)}
              aria-expanded={recordOpen}
              data-testid="sal-crate-tag"
            >
              <span className={styles.crateTagTitle}>SAL Crate Tag</span>
              <span className={styles.crateTagHint}>
                {recordOpen ? 'Hide Sample CRM Record' : 'Click Tag → Sample CRM Record'}
              </span>
            </button>
          </div>

          <div className={styles.dockZone} aria-hidden="true">
            <svg width="88" height="48" viewBox="0 0 88 48" fill="none">
              <rect x="8" y="34" width="72" height="10" rx="2" fill="#0F2C52" />
              <circle cx="44" cy="18" r="5" fill="#5EEAD4" />
              <path d="M36 34C36 27.5 52 27.5 52 34H36Z" fill="#14B8A6" />
            </svg>
            <span className={styles.zoneCaption}>Sales on Dock</span>
          </div>
        </div>

        {recordOpen && (
          <div
            className={styles.crmDrawer}
            data-testid="sal-sample-crm-record"
            role="region"
            aria-label="Sample CRM Record"
          >
            <div className={styles.crmDrawerHeader}>
              <strong className={styles.crmDrawerTitle}>Sample CRM Record</strong>
              <span className={styles.crmDrawerStatus}>SAL Criteria Verified</span>
            </div>
            {SAMPLE_CRM_FIELDS.map((field) => (
              <div key={field.key} className={styles.crmRow}>
                <span className={styles.crmKey}>{field.key}</span>
                <span className={styles.crmVal}>{field.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}
