'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaProblemBackdrop.module.css';

export interface IqaProblemBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated atmospheric backdrop exclusively for the Problem section.
 * Full-bleed seamless icy-blue wave layer with a soft left contrast veil that
 * keeps the pain-point copy crisp while the ProblemGapScene sits in the right column.
 */
export function IqaProblemBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaProblemBackdropProps) {
  const safeProgress = reducedMotion
    ? 0
    : Math.max(-1, Math.min(1, Number.isFinite(scrollProgress) ? scrollProgress : 0));
  const safeMx = reducedMotion
    ? 0
    : Math.max(-1, Math.min(1, Number.isFinite(pointerX) ? pointerX : 0));
  const safeMy = reducedMotion
    ? 0
    : Math.max(-1, Math.min(1, Number.isFinite(pointerY) ? pointerY : 0));

  const styleVars = {
    '--df-prob-p': safeProgress.toFixed(3),
    '--df-prob-mx': safeMx.toFixed(3),
    '--df-prob-my': safeMy.toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.backdropRoot}
      style={styleVars}
      aria-hidden="true"
      data-testid="section-3d-backdrop"
    >
      <div className={styles.bgWaveLayer}>
        <Image
          src="/images/services/iqa-problem-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgWaveImg}
        />
      </div>

      <div className={styles.leftContrastVeil} />
      <div className={styles.studioLightSheen} />
    </div>
  );
}
