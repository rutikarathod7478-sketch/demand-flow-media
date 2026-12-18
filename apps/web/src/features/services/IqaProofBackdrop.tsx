'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaProofBackdrop.module.css';

export interface IqaProofBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated sculpted icy-blue wave backdrop exclusively for the /services/iqa Proof
 * section. Keeps the background pure (without a second card) so the single
 * 3D crystal-glass testimonial card stands as the sole focal card in #proof.
 */
export function IqaProofBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaProofBackdropProps) {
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
    '--df-proof-p': safeProgress.toFixed(3),
    '--df-proof-mx': safeMx.toFixed(3),
    '--df-proof-my': safeMy.toFixed(3),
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
      <div className={styles.softAmbientWash} />
      <div className={styles.foregroundSculptDome} />
    </div>
  );
}
