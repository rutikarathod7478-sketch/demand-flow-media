'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { ServiceWorkflowStep } from './service-pages.data';
import styles from './IqaWhatWeDo3DStage.module.css';

export interface IqaWhatWeDo3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
  readonly steps: readonly ServiceWorkflowStep[];
}

/**
 * Isolated right-column visual stage for the /services/iqa What We Do section.
 * Overlays subtle glowing signal core pulse & compact 5-step flow pills below
 * the 3D crystal-glass Qualification Engine sculpture without obscuring it.
 */
export function IqaWhatWeDo3DStage({
  scrollProgress,
  reducedMotion,
  steps,
}: IqaWhatWeDo3DStageProps) {
  const styleVars = {
    '--df-wwd-stage-p': (reducedMotion ? 0 : scrollProgress).toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.stageRoot}
      style={styleVars}
      data-testid="iqa-whatwedo-3d-stage"
    >
      <div className={styles.desktopAmbientLayer} aria-hidden="true">
        <span className={styles.engineCoreGlow} />
        <span className={styles.glintMotifA} />
        <span className={styles.glintMotifB} />
      </div>

      <div className={styles.mobileVisualFrame} aria-hidden="true">
        <Image
          src="/images/services/iqa-whatwedo-visual.jpg"
          alt=""
          fill
          sizes="(max-width: 959px) 380px, 1px"
          className={styles.mobileVisualImg}
        />
      </div>

      <div className={styles.stepChipStrip} aria-hidden="true">
        {steps.map((step, idx) => {
          const isFinal = idx === steps.length - 1;
          return (
            <span
              key={step.number}
              className={`${styles.stepChip} ${isFinal ? styles.stepChipFinal : ''}`}
            >
              <span className={styles.stepChipNum}>{step.number}</span>
              <span>{step.title.replace(/\.$/, '')}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
