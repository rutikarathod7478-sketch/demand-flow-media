'use client';

import type { CSSProperties } from 'react';
import { ProblemGapScene, type ProblemGapVariant } from './ProblemGapScene';
import styles from './IqaProblem3DStage.module.css';

export interface IqaProblem3DStageProps {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
  readonly variant?: ProblemGapVariant;
}

/**
 * Right-column visual stage for the Problem section: a "signal gap" diagram where
 * buying signals on the left never reach the sales/CRM inbox on the right.
 * Variant-aware — 'iqa' shows intent research, 'pql' shows product usage events.
 */
export function IqaProblem3DStage({
  scrollProgress,
  reducedMotion,
  variant = 'iqa',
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
      <ProblemGapScene
        variant={variant}
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
