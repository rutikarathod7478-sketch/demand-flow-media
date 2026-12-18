'use client';

import { useState } from 'react';
import styles from './SignalTideScene.module.css';

interface JourneyPhase {
  readonly label: string;
  readonly tag: string;
  readonly summary: string;
}

function getJourneyPhase(signalLevel: number): JourneyPhase {
  if (signalLevel < 35) {
    return {
      label: 'Paused — Low Account Activity',
      tag: 'Ebb Tide · Hold',
      summary:
        'Messages pause when interest fades, protecting your list and your sender reputation.',
    };
  }
  if (signalLevel < 75) {
    return {
      label: 'Active Signal-Triggered Journey',
      tag: 'Rising Tide · Nurture',
      summary:
        'Food appears as the account swims closer: content matches its role and stage while paying attention.',
    };
  }
  return {
    label: 'CRM Sales Alert Delivered',
    tag: 'High Tide · Handoff',
    summary:
      'Engagement crosses your threshold and alerts sales in your CRM at the moment of interest.',
  };
}

/**
 * Interactive Signal-Triggered Nurture hero scene: water rises and falls with
 * account activity, food appears only when the fish swims close, and a signal
 * slider updates the journey state live.
 */
export function SignalTideScene() {
  const [signalLevel, setSignalLevel] = useState<number>(65);
  const phase = getJourneyPhase(signalLevel);

  const waterHeightPercent = Math.round(28 + signalLevel * 0.56);
  const fishX = Math.round(48 + (signalLevel / 100) * 238);
  const fishY = Math.round(132 - (signalLevel / 100) * 66);

  const foodNodes = [
    { id: 'f1', threshold: 35, x: 155, y: 108 },
    { id: 'f2', threshold: 60, x: 222, y: 84 },
    { id: 'f3', threshold: 75, x: 294, y: 62 },
  ] as const;

  return (
    <figure
      id="nurture-journey-map"
      className={styles.sceneCard}
      aria-label="Interactive tide where water rises with account activity and food appears when a fish swims close"
      data-testid="signal-tide-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Signal Tide · Account Activity</span>
        <span className={styles.barHint}>{phase.tag}</span>
      </div>

      <div className={styles.tideStage}>
        <div className={styles.tideTank}>
          <div
            className={styles.waterBody}
            style={{ height: `${waterHeightPercent}%` }}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 360 160"
            className={styles.tideSvg}
            role="img"
            aria-label="Fish approaching nurture touchpoints as account signal intensity rises"
          >
            {foodNodes.map((node) => {
              const isVisible = signalLevel >= node.threshold;
              return (
                <circle
                  key={node.id}
                  cx={node.x}
                  cy={node.y}
                  r={isVisible ? 6 : 4}
                  fill="#5eead4"
                  opacity={isVisible ? 1 : 0}
                  className={`${styles.foodPellet} ${
                    isVisible ? styles.foodPelletVisible : ''
                  }`}
                />
              );
            })}

            <g
              className={styles.fishNode}
              style={{ transform: `translate(${fishX}px, ${fishY}px)` }}
            >
              <path d="M-12 0C-6 -8 8 -8 16 0C8 8 -6 8 -12 0Z" fill="#38bdf8" />
              <path d="M-11 0L-20 -6V6L-11 0Z" fill="#7dd3fc" />
              <circle cx="9" cy="-1.5" r="1.6" fill="#041022" />
            </g>
          </svg>
        </div>

        <label className={styles.sliderBox}>
          <span className={styles.sliderLabelRow}>
            <span>Account Signal Level</span>
            <span className={styles.sliderValueBadge}>{signalLevel}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={signalLevel}
            onChange={(e) => setSignalLevel(Number(e.target.value))}
            aria-label="Move signal slider to watch the nurture journey change"
            data-testid="nurture-signal-slider"
            className={styles.signalSlider}
          />
        </label>

        <div
          className={styles.inspectorCard}
          data-testid="nurture-tide-inspector"
          role="region"
          aria-live="polite"
        >
          <div className={styles.inspectorHeader}>
            <strong className={styles.inspectorTitle}>{phase.label}</strong>
            <span className={styles.inspectorTag}>Signal: {signalLevel}%</span>
          </div>
          <p className={styles.inspectorDesc}>{phase.summary}</p>
        </div>
      </div>
    </figure>
  );
}
