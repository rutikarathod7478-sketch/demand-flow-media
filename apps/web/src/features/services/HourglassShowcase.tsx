'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { HourglassCascadeCanvas } from './HourglassCascadeCanvas';
import {
  QUALIFICATION_STAGES,
  type QualificationStageConfig,
  type QualificationStageId,
} from './services.data';
import styles from './ServicesOverviewPage.module.css';

export interface HourglassShowcaseProps {
  activeStage: QualificationStageId;
  journeyProgress: number;
  onSelectStage: (stageId: QualificationStageId) => void;
}

const CAMERA_KEYFRAMES = [
  { p: 0, pan: -16.5, scale: 1.5 },
  { p: 0.25, pan: -28.0, scale: 1.56 },
  { p: 0.5, pan: -41.5, scale: 1.58 },
  { p: 0.75, pan: -46.5, scale: 1.46 },
  { p: 1, pan: -14.5, scale: 0.96 },
] as const;

function interpolateScrollCamera(p: number): { pan: number; scale: number } {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i]!;
    const b = CAMERA_KEYFRAMES[i + 1]!;
    if (clamped >= a.p && clamped <= b.p) {
      const t = (clamped - a.p) / (b.p - a.p);
      const smoothT = t * t * (3 - 2 * t);
      return {
        pan: Number((a.pan + (b.pan - a.pan) * smoothT).toFixed(2)),
        scale: Number((a.scale + (b.scale - a.scale) * smoothT).toFixed(4)),
      };
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1]!;
  return { pan: last.pan, scale: last.scale };
}

/**
 * Unbroken sticky 3D glass hourglass driven strictly by vertical scroll progress (0.0 -> 1.0).
 * Zero auto-looping idle animations and zero cursor-hover drift.
 */
export function HourglassShowcase({
  activeStage,
  journeyProgress,
  onSelectStage,
}: HourglassShowcaseProps) {
  const activeMeta: QualificationStageConfig =
    QUALIFICATION_STAGES.find((stage) => stage.id === activeStage) ??
    QUALIFICATION_STAGES[0]!;

  const p = Math.max(0, Math.min(1, journeyProgress));

  // Monotonic zoomed scroll-driven camera focus & 3D depth parameters
  const { pan: panPercent, scale: depthScale } = interpolateScrollCamera(p);
  const tiltX = Number(((0.5 - p) * 10).toFixed(2));

  const stageStyle = {
    '--hg-pan-y': `${panPercent}%`,
    '--hg-scale': depthScale,
    '--hg-tilt-x': `${tiltX}deg`,
  } as CSSProperties;

  return (
    <div
      className={styles.hourglassColumnInner}
      style={stageStyle}
      data-testid="services-3d-hourglass"
      data-active-stage={activeStage}
      data-scroll-progress={p.toFixed(2)}
    >
      <div className={styles.hourglassStatusBar}>
        <span className={styles.hourglassStatusCode}>{activeMeta.code}</span>
        <span className={styles.hourglassStatusTitle}>{activeMeta.title}</span>
      </div>

      {/* Seamless Feathered Viewport Framing the Unbroken 864x1152 Glass Hourglass */}
      <div className={styles.hourglassCameraWindow}>
        <div className={styles.hourglass3DStage}>
          <Image
            src="/images/services/lead-qualification-hourglass.png"
            alt="DemandFlow Media Continuous 3D Glass Hourglass — MQL, HQL, BANT, SQL, Appointment, and Business Growth"
            width={864}
            height={1152}
            priority
            className={styles.hourglassArtwork}
          />

          <HourglassCascadeCanvas journeyProgress={p} />

          {/* Clickable zone hotspots aligned to MQL, HQL, BANT, SQL, and Appointment */}
          <div className={styles.chamberHotspotsLayer}>
            {QUALIFICATION_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onSelectStage(stage.id)}
                  className={styles.chamberHotspot}
                  style={{ top: `${stage.funnelFocusPercent}%` }}
                  aria-label={`Jump to ${stage.code}: ${stage.title}`}
                  aria-pressed={isSelected}
                  data-testid={`hourglass-tier-${stage.id}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
