'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaWhatYouGetBackdrop.module.css';

export interface IqaWhatYouGetBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated sculpted wave backdrop exclusively for the /services/iqa What You Get
 * section. Keeps all motion and depth layers strictly confined inside #what-we-get.
 */
export function IqaWhatYouGetBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaWhatYouGetBackdropProps) {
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
    '--df-wyg-p': safeProgress.toFixed(3),
    '--df-wyg-mx': safeMx.toFixed(3),
    '--df-wyg-my': safeMy.toFixed(3),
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
      <div className={styles.leftContrastVeil} />
      <span className={styles.bokehOrbTop} />
      <span className={styles.bokehOrbLower} />
    </div>
  );
}
