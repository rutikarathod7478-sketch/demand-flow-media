'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaResult3DStage.module.css';

export interface IqaResult3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}

/**
 * Isolated right-column visual stage for the /services/iqa Result section.
 * On desktop, overlays subtle upward shimmer & light motes over the exact 3D
 * ascending glass bars; on mobile, frames the 3D bars cleanly below the copy.
 */
export function IqaResult3DStage({
  scrollProgress,
  reducedMotion,
}: IqaResult3DStageProps) {
  const styleVars = {
    '--df-res-stage-p': (reducedMotion ? 0 : scrollProgress).toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.stageRoot}
      style={styleVars}
      data-testid="iqa-result-3d-stage"
    >
      <div className={styles.desktopAmbientLayer} aria-hidden="true">
        <span className={styles.growthAuraGlow} />
        <span className={styles.glintMotifA} />
        <span className={styles.glintMotifB} />
      </div>

      <div className={styles.mobileVisualFrame} aria-hidden="true">
        <Image
          src="/images/services/iqa-result-visual.jpg"
          alt=""
          fill
          sizes="(max-width: 959px) 380px, 1px"
          className={styles.mobileVisualImg}
        />
      </div>
    </div>
  );
}
