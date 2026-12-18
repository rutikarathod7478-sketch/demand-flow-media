'use client';

import { useState } from 'react';
import styles from './EmailBottlesScene.module.css';

interface EmailBottleMessage {
  readonly id: 'economic' | 'technical';
  readonly bottleLabel: string;
  readonly role: string;
  readonly signal: string;
  readonly subject: string;
  readonly body: string;
  readonly complianceNote: string;
}

const SAMPLE_BOTTLES: readonly EmailBottleMessage[] = [
  {
    id: 'economic',
    bottleLabel: 'Bottle 01 · Economic Buyer',
    role: 'VP Finance / Budget Owner',
    signal: 'Signal: Pricing Review + Team Expansion',
    subject: 'Quick check on your Q2 rollout timing',
    body: 'Saw your team expanded revenue ops headcount while reviewing rollout benchmarks. Want a two-minute breakdown of expected payback before your planning meeting?',
    complianceNote: 'Verified Inbox · Regional Consent & Suppression Checked',
  },
  {
    id: 'technical',
    bottleLabel: 'Bottle 02 · Technical Evaluator',
    role: 'Director of Systems',
    signal: 'Signal: Stack Comparison Activity',
    subject: 'CRM & API field handoff note',
    body: 'Noticed your engineering group evaluating CRM routing options this week. Happy to share how clean field schema mapping avoids duplicate records.',
    complianceNote: 'Verified Inbox · Modest Per-Sender Volume',
  },
];

/**
 * Interactive Signal-Triggered Email Outreach hero scene: two messages in bottles
 * drifting along separate currents toward the same boat after signal ripples fire.
 * Clicking a bottle opens its sample signal-triggered message.
 */
export function EmailBottlesScene() {
  const [openId, setOpenId] = useState<EmailBottleMessage['id']>('economic');
  const activeBottle =
    SAMPLE_BOTTLES.find((item) => item.id === openId) ?? SAMPLE_BOTTLES[0]!;

  return (
    <figure
      id="sample-email-sequence"
      className={styles.sceneCard}
      aria-label="Two messages in bottles drifting along separate currents to the same boat after signal ripples fire"
      data-testid="email-bottles-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Two Currents · Signal Bottles</span>
        <span className={styles.barHint}>Ripple Fires → Bottle Released</span>
      </div>

      <div className={styles.oceanStage}>
        <div className={styles.currentsBox}>
          <div className={styles.streamsCol}>
            {SAMPLE_BOTTLES.map((bottle, idx) => {
              const isOpen = bottle.id === openId;
              return (
                <div key={bottle.id} className={styles.currentLane}>
                  <span className={styles.signalOrigin} aria-hidden="true">
                    <span className={styles.rippleRing} />
                    <span className={styles.rippleDot} />
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpenId(bottle.id)}
                    aria-pressed={isOpen}
                    data-testid={`email-bottle-${bottle.id}`}
                    className={`${styles.bottleBtn} ${
                      idx === 1 ? styles.bottleBtnBottom : ''
                    } ${isOpen ? styles.bottleBtnOpen : ''}`}
                  >
                    <span className={styles.bottleTitle}>{bottle.bottleLabel}</span>
                    <span className={styles.bottleCta}>
                      {isOpen ? 'Reading Message' : 'Open Bottle'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className={styles.boatCol} aria-hidden="true">
            <svg width="64" height="44" viewBox="0 0 64 44" fill="none">
              <path d="M8 26H56L48 38H16L8 26Z" fill="#1e3a5f" />
              <path d="M32 6V26H46L32 6Z" fill="#38bdf8" />
              <path d="M30 10V26H19L30 10Z" fill="#5eead4" />
            </svg>
            <span className={styles.boatLabel}>Same Boat</span>
          </div>
        </div>

        <div
          key={activeBottle.id}
          className={styles.messageCard}
          data-testid="email-bottle-reader"
          role="region"
          aria-label={`Sample message for ${activeBottle.role}`}
        >
          <div className={styles.messageHeader}>
            <strong className={styles.messageSubject}>{activeBottle.subject}</strong>
            <span className={styles.messageSignalTag}>{activeBottle.signal}</span>
          </div>
          <p className={styles.messageBody}>{activeBottle.body}</p>
          <div className={styles.messageFooter}>
            {activeBottle.role} · {activeBottle.complianceNote}
          </div>
        </div>
      </div>
    </figure>
  );
}
