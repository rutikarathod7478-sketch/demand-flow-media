import type { ReactNode } from 'react';
import styles from './Grid.module.css';

export type GridColumns = 1 | 2 | 3 | 4;
export type GridGap = '2' | '4' | '6' | '8';

export interface GridProps {
  children: ReactNode;
  columns?: GridColumns;
  gap?: GridGap;
  className?: string;
}

const COLS_MAP: Record<GridColumns, string | undefined> = {
  1: undefined,
  2: styles.cols2,
  3: styles.cols3,
  4: styles.cols4,
};

const GAP_MAP: Record<GridGap, string | undefined> = {
  '2': styles.gap2,
  '4': styles.gap4,
  '6': styles.gap6,
  '8': styles.gap8,
};

export function Grid({ children, columns = 2, gap = '4', className }: GridProps) {
  const classes = [styles.gridRoot, COLS_MAP[columns], GAP_MAP[gap], className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
