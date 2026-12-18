'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaFaqBackdrop.module.css';

export interface IqaFaqBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated 3D sculpted backdrop exclusively for the /services/iqa FAQ section.
 * Pairs a full-bleed seamless wave layer with a framed 16:9 focal composition
 * so the 3D glass question mark, orbital ring, and floating orbs remain 100%
 * visible and unclipped across screen sizes without leaking into other sections.
 */
export function IqaFaqBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaFaqBackdropProps) {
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
    '--df-faq-p': safeProgress.toFixed(3),
    '--df-faq-mx': safeMx.toFixed(3),
    '--df-faq-my': safeMy.toFixed(3),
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
          src="/images/services/iqa-faq-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgWaveImg}
        />
      </div>

      <div className={styles.focalFrameDesktop}>
        <div className={styles.sceneCanvasWrap}>
          <Image
            src="/images/services/iqa-faq-visual.jpg"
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
