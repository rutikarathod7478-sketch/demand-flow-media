'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './IqaProblem3DStage.module.css';

export interface IqaProblem3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}

/**
 * Isolated right-column visual stage for the /services/iqa Problem section.
 * On desktop, overlays subtle ambient crystal aura & pulse over the exact sculpted
 * glass sphere scene; on mobile, frames the 3D sphere visual below the pain points.
 */
export function IqaProblem3DStage({
  scrollProgress,
  reducedMotion,
}: IqaProblem3DStageProps) {
  const styleVars = {
    '--df-prob-stage-p': (reducedMotion ? 0 : scrollProgress).toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.stageRoot}
      style={styleVars}
      data-testid="iqa-problem-3d-stage"
    >
      <div className={styles.desktopAmbientLayer} aria-hidden="true">
        <span className={styles.sphereAuraGlow} />
        <span className={styles.alertPulseGlow} />
        <span className={styles.glintMotifA} />
        <span className={styles.glintMotifB} />
      </div>

      <div className={styles.mobileVisualFrame} aria-hidden="true">
        <Image
          src="/images/services/iqa-problem-visual.jpg"
          alt=""
          fill
          sizes="(max-width: 959px) 380px, 1px"
          className={styles.mobileVisualImg}
        />
      </div>
    </div>
  );
}
