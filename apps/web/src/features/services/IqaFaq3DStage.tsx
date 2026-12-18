'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaFaq3DStage.module.css';

export interface IqaFaq3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}

/**
 * Isolated right-column visual stage for the /services/iqa FAQ section.
 * On desktop, overlays gentle ambient crystal shimmer over the exact sculpted 3D
 * question mark backdrop; on mobile, frames the 3D question mark cleanly below
 * the FAQ list.
 */
export function IqaFaq3DStage({
  scrollProgress,
  reducedMotion,
}: IqaFaq3DStageProps) {
  const styleVars = {
    '--df-faq-stage-p': (reducedMotion ? 0 : scrollProgress).toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.stageRoot}
      style={styleVars}
      data-testid="iqa-faq-3d-stage"
    >
      <div className={styles.desktopAmbientLayer} aria-hidden="true">
        <span className={styles.crystalAuraGlow} />
        <span className={styles.glintMotifA} />
        <span className={styles.glintMotifB} />
        <span className={styles.glintMotifC} />
      </div>

      <div className={styles.mobileVisualFrame} aria-hidden="true">
        <Image
          src="/images/services/iqa-faq-visual.jpg"
          alt=""
          fill
          sizes="(max-width: 959px) 360px, 1px"
          className={styles.mobileVisualImg}
        />
      </div>
    </div>
  );
}
