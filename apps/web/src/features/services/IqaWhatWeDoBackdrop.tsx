'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaWhatWeDoBackdrop.module.css';

export interface IqaWhatWeDoBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated 3D sculpted backdrop exclusively for the /services/iqa What We Do
 * section. Pairs a matching studio floor wash with an uncropped 16:9 focal
 * composition of the 3D crystal-glass Qualification Engine sculpture without
 * leaking into adjacent sections.
 */
export function IqaWhatWeDoBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaWhatWeDoBackdropProps) {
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
    '--df-wwd-p': safeProgress.toFixed(3),
    '--df-wwd-mx': safeMx.toFixed(3),
    '--df-wwd-my': safeMy.toFixed(3),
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
            src="/images/services/iqa-whatwedo-visual.jpg"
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
