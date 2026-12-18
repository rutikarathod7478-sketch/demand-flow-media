'use client';

import { useState } from 'react';
import styles from './CrmAquariumScene.module.css';

/**
 * Interactive CRM Data Health hero scene: a clouded aquarium cleared pane by pane
 * via a before-to-after wipe slider, while twin duplicate fish merge into one
 * clean record and stale records drift out.
 */
export function CrmAquariumScene() {
  const [wipePercent, setWipePercent] = useState<number>(80);

  const pane1Cleared = wipePercent >= 25;
  const pane2Cleared = wipePercent >= 55;
  const pane3Cleared = wipePercent >= 80;

  const twinsMerged = wipePercent >= 60;
  const twinOffset = Math.max(0, Math.round((1 - Math.min(1, wipePercent / 65)) * 26));
  const staleOpacity = Math.max(0.08, 1 - wipePercent / 90);
  const staleShiftX = Math.round((wipePercent / 100) * 44);

  const statusTitle =
    wipePercent < 35
      ? 'Before Cleanse · Clouded CRM'
      : wipePercent < 75
        ? 'Cleaning Pane by Pane'
        : 'After Cleanse · Trusted CRM';

  return (
    <figure
      id="sample-audit-report"
      className={styles.sceneCard}
      aria-label="Clouded aquarium being wiped clean pane by pane while duplicate fish merge and faded fish drift out"
      data-testid="crm-aquarium-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Aquarium Wipe · CRM Cleanse</span>
        <span className={styles.barHint}>{statusTitle}</span>
      </div>

      <div className={styles.aquariumStage}>
        <div className={styles.tankFrame}>
          <div className={styles.panesOverlay} aria-hidden="true">
            <div
              className={`${styles.glassPane} ${
                pane1Cleared ? styles.glassPaneCleared : ''
              }`}
            />
            <div
              className={`${styles.glassPane} ${
                pane2Cleared ? styles.glassPaneCleared : ''
              }`}
            />
            <div
              className={`${styles.glassPane} ${
                pane3Cleared ? styles.glassPaneCleared : ''
              }`}
            />
          </div>

          <div
            className={styles.wipeLine}
            style={{ left: `${wipePercent}%` }}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 360 150"
            className={styles.tankSvg}
            role="img"
            aria-label="Twin duplicate fish merging into one clean record while stale faded fish drift out"
          >
            {/* Twin fish 1 -> merges into single clean teal fish */}
            <g
              className={styles.twinFish}
              style={{
                transform: `translate(${115}px, ${56 - twinOffset * 0.45}px)`,
              }}
            >
              <path
                d="M-14 0C-7 -8 8 -8 18 0C8 8 -7 8 -14 0Z"
                fill={twinsMerged ? '#2dd4bf' : '#38bdf8'}
              />
              <path
                d="M-13 0L-22 -6V6L-13 0Z"
                fill={twinsMerged ? '#5eead4' : '#7dd3fc'}
              />
            </g>

            {/* Twin fish 2 -> overlaps into twin 1 cleanly */}
            <g
              className={styles.twinFish}
              style={{
                transform: `translate(${115 + twinOffset}px, ${56 + twinOffset * 0.6}px)`,
                opacity: twinsMerged ? 0 : 0.92,
              }}
            >
              <path d="M-14 0C-7 -8 8 -8 18 0C8 8 -7 8 -14 0Z" fill="#38bdf8" />
              <path d="M-13 0L-22 -6V6L-13 0Z" fill="#7dd3fc" />
            </g>

            {/* Verified buying-group label inside cleared water */}
            <text
              x="148"
              y="60"
              fill="#e2e8f0"
              fontSize="10"
              fontWeight="700"
              opacity={twinsMerged ? 1 : 0.35}
            >
              {twinsMerged ? 'Merged · 1 Owner (Verified)' : 'Duplicate x3 Owners'}
            </text>

            {/* Stale / faded records drifting out */}
            <g
              className={styles.staleFish}
              style={{
                transform: `translate(${250 + staleShiftX}px, 112px)`,
                opacity: staleOpacity,
              }}
            >
              <path d="M-11 0C-5 -6 6 -6 14 0C6 6 -5 6 -11 0Z" fill="#94a3b8" />
              <path d="M-10 0L-17 -5V5L-10 0Z" fill="#64748b" />
            </g>
          </svg>
        </div>

        <label className={styles.sliderCard}>
          <span className={styles.sliderLabels}>
            <span>Wipe Slider (Before &rarr; After)</span>
            <span className={styles.sliderValue}>{wipePercent}% Cleared</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={wipePercent}
            onChange={(e) => setWipePercent(Number(e.target.value))}
            aria-label="Drag wipe slider to move CRM aquarium from before to after"
            data-testid="crm-wipe-slider"
            className={styles.wipeSlider}
          />
        </label>

        <div
          className={styles.auditInspector}
          data-testid="crm-audit-inspector"
          role="region"
          aria-live="polite"
        >
          <div className={styles.inspectorTop}>
            <strong className={styles.inspectorHeading}>{statusTitle}</strong>
            <span className={styles.inspectorBadge}>
              {wipePercent >= 75 ? 'After Cleanse' : 'Before / Cleansing'}
            </span>
          </div>
          <div className={styles.auditRow}>
            <span className={styles.auditKey}>Duplicates</span>
            <span className={styles.auditVal}>
              {wipePercent >= 60
                ? 'Merged into 1 verified contact'
                : '3 copies across 3 owners'}
            </span>
          </div>
          <div className={styles.auditRow}>
            <span className={styles.auditKey}>Routing & Fields</span>
            <span className={styles.auditVal}>
              {wipePercent >= 80
                ? 'Account & buying group tied · 99.8% verified'
                : 'Missing fields · Territory mismatch'}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
