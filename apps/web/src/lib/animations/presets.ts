import type { CSSProperties } from 'react';
import styles from './animations.module.css';
import type { MotionConfig, MotionDuration, MotionPreset } from './types';

export const MOTION_DURATION_VAR: Record<MotionDuration, string> = {
  instant: 'var(--df-duration-instant)',
  fast: 'var(--df-duration-fast)',
  normal: 'var(--df-duration-normal)',
  slow: 'var(--df-duration-slow)',
};

const PRESET_CLASS_MAP: Record<MotionPreset, string | undefined> = {
  none: undefined,
  fade: styles.fadeEnter,
  slideUp: styles.slideUp,
  slideDown: styles.slideDown,
  scaleIn: styles.scaleIn,
};

export function getMotionClass(preset: MotionPreset): string {
  if (preset === 'none') {
    return '';
  }

  return [styles.motionBase, PRESET_CLASS_MAP[preset]].filter(Boolean).join(' ');
}

export function getMotionStyleVars(config: MotionConfig): CSSProperties {
  const duration = config.duration ?? 'normal';
  const delayMs = Math.max(0, config.delayMs ?? 0);

  return {
    ['--df-local-duration' as string]: MOTION_DURATION_VAR[duration],
    ['--df-local-delay' as string]: `${delayMs}ms`,
  };
}
