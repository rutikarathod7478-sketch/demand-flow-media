'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './FullFunnelDepthScene.module.css';

interface SeaDepthStage {
  readonly id: 'surface' | 'midwater' | 'harbor';
  readonly depthLabel: string;
  readonly stageTitle: string;
  readonly sceneCaption: string;
  readonly channels: string;
  readonly measures: string;
}

const SEA_DEPTHS: readonly SeaDepthStage[] = [
  {
    id: 'surface',
    depthLabel: 'Surface · Awareness',
    stageTitle: 'First Research & Feed',
    sceneCaption: 'Feed scatters across the surface',
    channels: 'Content distribution, display, and LinkedIn media',
    measures: 'ICP reach, topic signal lift, and engaged target accounts',
  },
  {
    id: 'midwater',
    depthLabel: 'Mid Water · Evaluation',
    stageTitle: 'Schools Gather',
    sceneCaption: 'Schools gather in mid water',
    channels: 'Signal-triggered nurture, retargeting, and outbound',
    measures: 'Movement between stages and buying-group engagement',
  },
  {
    id: 'harbor',
    depthLabel: 'Harbor · Decision',
    stageTitle: 'Harbor Arrival & SAL',
    sceneCaption: 'Schools reach the harbor below',
    channels: 'CRM handoff and coordinated sales follow-up',
    measures: 'Accepted accounts, pipeline created, and pipeline velocity',
  },
];

function DepthVisualGlyph({ id }: { readonly id: SeaDepthStage['id'] }) {
  if (id === 'surface') {
    return (
      <span className={styles.surfaceFeedDots} aria-hidden="true">
        <span className={styles.feedDot} />
        <span className={styles.feedDot} />
        <span className={styles.feedDot} />
        <span className={styles.feedDot} />
      </span>
    );
  }

  if (id === 'midwater') {
    return (
      <svg width="64" height="24" viewBox="0 0 64 24" fill="none" aria-hidden="true">
        <path d="M8 12C12 7 21 7 26 12C21 17 12 17 8 12Z" fill="#38bdf8" />
        <path d="M25 8C29 4 36 4 40 8C36 12 29 12 25 8Z" fill="#7dd3fc" />
        <path d="M36 15C41 10 50 10 56 15C50 20 41 20 36 15Z" fill="#2dd4bf" />
      </svg>
    );
  }

  return (
    <svg width="64" height="24" viewBox="0 0 64 24" fill="none" aria-hidden="true">
      <rect x="6" y="16" width="52" height="5" rx="2" fill="#0ea5e9" opacity="0.6" />
      <path d="M16 14H42L38 19H20L16 14Z" fill="#5eead4" />
      <rect x="46" y="8" width="10" height="8" rx="1.5" fill="#bae6fd" />
    </svg>
  );
}

/**
 * Interactive Full-Funnel Signal Program hero scene: a cross-section of the sea
 * progressing from surface feed scatter to mid-water schools and the harbor below.
 * Scrolling shifts the active depth; clicking any depth displays its channels and measures.
 */
export function FullFunnelDepthScene() {
  const reducedMotion = useReducedMotion();
  const figureRef = useRef<HTMLElement>(null);
  const [selectedDepthId, setSelectedDepthId] = useState<SeaDepthStage['id']>('surface');
  const [manualLock, setManualLock] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion || manualLock) {
      return;
    }

    const handleScroll = () => {
      if (!figureRef.current) return;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / docHeight));
      if (progress < 0.22) {
        setSelectedDepthId('surface');
      } else if (progress < 0.55) {
        setSelectedDepthId('midwater');
      } else {
        setSelectedDepthId('harbor');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion, manualLock]);

  const activeDepth =
    SEA_DEPTHS.find((item) => item.id === selectedDepthId) ?? SEA_DEPTHS[0]!;

  return (
    <figure
      ref={figureRef}
      id="full-funnel-report"
      className={styles.sceneCard}
      aria-label="Sea cross-section showing surface feed scatter, mid-water schools, and harbor handoff below"
      data-testid="full-funnel-depth-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Sea Cross-Section · One Funnel</span>
        <span className={styles.barHint}>Depth: {activeDepth.depthLabel}</span>
      </div>

      <div className={styles.seaCrossSection}>
        {SEA_DEPTHS.map((depth) => {
          const isSelected = depth.id === selectedDepthId;
          return (
            <button
              key={depth.id}
              type="button"
              onClick={() => {
                setManualLock(true);
                setSelectedDepthId(depth.id);
              }}
              aria-pressed={isSelected}
              data-testid={`funnel-depth-${depth.id}`}
              className={`${styles.depthBand} ${
                isSelected ? styles.depthBandActive : ''
              }`}
            >
              <span className={styles.depthMeter}>{depth.depthLabel}</span>
              <span className={styles.depthCopy}>
                <span className={styles.depthTitle}>{depth.stageTitle}</span>
                <span className={styles.depthDesc}>{depth.sceneCaption}</span>
              </span>
              <span className={styles.depthVisual}>
                <DepthVisualGlyph id={depth.id} />
              </span>
            </button>
          );
        })}

        <div
          key={activeDepth.id}
          className={styles.inspectorPanel}
          data-testid="funnel-depth-inspector"
          role="region"
          aria-label={`${activeDepth.stageTitle} channels and measures`}
        >
          <div className={styles.inspectorHeader}>
            <strong className={styles.inspectorTitle}>{activeDepth.stageTitle}</strong>
            <span className={styles.inspectorStageTag}>{activeDepth.depthLabel}</span>
          </div>
          <div className={styles.inspectorRow}>
            <span className={styles.inspectorKey}>Channels</span>
            <span className={styles.inspectorVal}>{activeDepth.channels}</span>
          </div>
          <div className={styles.inspectorRow}>
            <span className={styles.inspectorKey}>Measures</span>
            <span className={styles.inspectorVal}>{activeDepth.measures}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
