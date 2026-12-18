'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaMeasure3DStage.module.css';

export interface IqaMeasure3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}

/**
 * Isolated right-column visual stage for the /services/iqa How We Measure section.
 * On desktop, overlays subtle ambient shimmer & light motes over the exact 3D
 * glass analytics tablet; on mobile, frames the tablet visual cleanly below copy.
 */
export function IqaMeasure3DStage({
  scrollProgress,
  reducedMotion,
}: IqaMeasure3DStageProps) {
  const styleVars = {
    '--df-meas-stage-p': (reducedMotion ? 0 : scrollProgress).toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.stageRoot}
      style={styleVars}
      data-testid="iqa-measure-3d-stage"
    >
      <div className={styles.desktopAmbientLayer} aria-hidden="true">
        <span className={styles.tabletAuraGlow} />
        <span className={styles.glintMotifA} />
        <span className={styles.glintMotifB} />
      </div>

      <div className={styles.mobileVisualFrame} aria-hidden="true">
        <Image
          src="/images/services/iqa-measure-visual.jpg"
          alt=""
          fill
          sizes="(max-width: 959px) 380px, 1px"
          className={styles.mobileVisualImg}
        />
      </div>
    </div>
  );
}
