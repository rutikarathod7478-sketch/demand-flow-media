'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { getMotionClass, getMotionStyleVars } from '@/lib/animations/presets';
import type { MotionDuration, MotionPreset } from '@/lib/animations/types';
import styles from './AnimatedBox.module.css';

export interface AnimatedBoxProps {
  children: ReactNode;
  preset?: MotionPreset;
  duration?: MotionDuration;
  delayMs?: number;
  className?: string;
  'data-testid'?: string;
}

export function AnimatedBox({
  children,
  preset = 'fade',
  duration = 'normal',
  delayMs = 0,
  className,
  'data-testid': testId,
}: AnimatedBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const effectivePreset: MotionPreset = prefersReducedMotion ? 'none' : preset;
  const motionClass = getMotionClass(effectivePreset);
  const inlineVars = getMotionStyleVars({
    preset: effectivePreset,
    duration: prefersReducedMotion ? 'instant' : duration,
    delayMs: prefersReducedMotion ? 0 : delayMs,
  });

  const classes = [styles.isolatedRoot, motionClass, className].filter(Boolean).join(' ');

  return (
    <div className={classes} style={inlineVars} data-testid={testId}>
      {children}
    </div>
  );
}
