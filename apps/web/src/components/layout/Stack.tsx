import type { ReactNode } from 'react';
import styles from './Stack.module.css';

export type StackDirection = 'vertical' | 'horizontal';
export type StackGap = '1' | '2' | '3' | '4' | '6' | '8';
export type StackAlign = 'start' | 'center' | 'stretch';
export type StackJustify = 'start' | 'between' | 'center';

export interface StackProps {
  children: ReactNode;
  direction?: StackDirection;
  gap?: StackGap;
  align?: StackAlign;
  justify?: StackJustify;
  wrap?: boolean;
  className?: string;
}

const GAP_MAP: Record<StackGap, string | undefined> = {
  '1': styles.gap1,
  '2': styles.gap2,
  '3': styles.gap3,
  '4': styles.gap4,
  '6': styles.gap6,
  '8': styles.gap8,
};

const ALIGN_MAP: Record<StackAlign, string | undefined> = {
  start: styles.alignStart,
  center: styles.alignCenter,
  stretch: styles.alignStretch,
};

const JUSTIFY_MAP: Record<StackJustify, string | undefined> = {
  start: styles.justifyStart,
  between: styles.justifyBetween,
  center: styles.justifyCenter,
};

export function Stack({
  children,
  direction = 'vertical',
  gap = '4',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
}: StackProps) {
  const classes = [
    styles.stackRoot,
    direction === 'horizontal' ? styles.dirHorizontal : styles.dirVertical,
    wrap ? styles.wrap : undefined,
    GAP_MAP[gap],
    ALIGN_MAP[align],
    JUSTIFY_MAP[justify],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
