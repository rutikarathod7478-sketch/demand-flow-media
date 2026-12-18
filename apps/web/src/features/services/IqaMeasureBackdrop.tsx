'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaMeasureBackdrop.module.css';

export interface IqaMeasureBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated 3D sculpted backdrop exclusively for the /services/iqa How We Measure
 * section. Pairs a full-bleed matching studio horizon wash with an uncropped
 * 16:9 focal composition of the 3D translucent glass analytics tablet, donut
 * quality ring, base ring, and sphere without leaking into adjacent sections.
 */
export function IqaMeasureBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaMeasureBackdropProps) {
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
    '--df-meas-p': safeProgress.toFixed(3),
    '--df-meas-mx': safeMx.toFixed(3),
    '--df-meas-my': safeMy.toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.backdropRoot}
      style={styleVars}
      aria-hidden="true"
      data-testid="section-3d-backdrop"
    >
      <div className={styles.bgStudioWash} />

      <div className={styles.focalFrameDesktop}>
        <div className={styles.sceneCanvasWrap}>
          <Image
            src="/images/services/iqa-measure-visual.jpg"
            alt=""
            fill
            sizes="(min-width: 960px) 1360px, 1px"
            className={styles.visualImgDesktop}
          />
        </div>
      </div>

      <div className={styles.leftContrastVeil} />
      <div className={styles.studioLightSheen} />
    </div>
  );
}
