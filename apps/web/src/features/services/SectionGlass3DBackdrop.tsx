'use client';

import type { CSSProperties } from 'react';
import styles from './SectionGlass3DBackdrop.module.css';

export interface SectionGlass3DBackdropProps {
  readonly scrollProgress: number;
  readonly variant?: 'a' | 'b';
  readonly reducedMotion?: boolean;
}

/**
 * Strictly isolated per-section 3D atmospheric sky backdrop: renders luminous
 * ice-blue/white gradients, wide frosted glass arches, bokeh orbs, and foreground
 * specular glass spheres driven exclusively by this single section's scrollProgress.
 */
export function SectionGlass3DBackdrop({
  scrollProgress,
  variant = 'a',
  reducedMotion = false,
}: SectionGlass3DBackdropProps) {
  const safeProgress = reducedMotion
    ? 0
    : Math.max(-1, Math.min(1, Number.isFinite(scrollProgress) ? scrollProgress : 0));

  const styleVars = {
    '--df-bg-p': safeProgress.toFixed(3),
  } as CSSProperties;

  return (
    <div
      className={styles.backdropLayer}
      style={styleVars}
      aria-hidden="true"
      data-testid="section-3d-backdrop"
    >
      <div
        className={variant === 'a' ? styles.skyWashVariantA : styles.skyWashVariantB}
      />
      <div className={styles.glassArchPrimary} />
      <div className={styles.glassArchSecondary} />
      <div className={styles.glassSweepCurve} />
      <div className={styles.bottomAtmosphereMist} />
      <span className={`${styles.bgGlassSphere} ${styles.sphereBokehTop}`} />
      <span className={`${styles.bgGlassSphere} ${styles.sphereFar}`} />
      <span className={`${styles.bgGlassSphere} ${styles.sphereMid}`} />
      <span className={`${styles.bgGlassSphere} ${styles.sphereNear}`} />
      <span className={`${styles.bgGlassSphere} ${styles.sphereAccent}`} />
    </div>
  );
}
