'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaCtaBackdrop.module.css';

export interface IqaCtaBackdropProps {
  readonly scrollProgress: number;
  readonly pointerX?: number;
  readonly pointerY?: number;
  readonly reducedMotion?: boolean;
}

/**
 * Isolated sculpted wave backdrop exclusively for the /services/iqa CTA section.
 * Matches the icy-blue wave atmosphere of the adjacent Proof (#proof) and FAQ
 * (#faq) sections while keeping all transforms strictly contained inside #cta.
 */
export function IqaCtaBackdrop({
  scrollProgress,
  pointerX = 0,
  pointerY = 0,
  reducedMotion = false,
}: IqaCtaBackdropProps) {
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
    '--df-cta-p': safeProgress.toFixed(3),
    '--df-cta-mx': safeMx.toFixed(3),
    '--df-cta-my': safeMy.toFixed(3),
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
