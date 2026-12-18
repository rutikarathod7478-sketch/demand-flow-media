export type MotionPreset = 'none' | 'fade' | 'slideUp' | 'slideDown' | 'scaleIn';

export type MotionDuration = 'instant' | 'fast' | 'normal' | 'slow';

export interface MotionConfig {
  preset?: MotionPreset;
  duration?: MotionDuration;
  delayMs?: number;
}
