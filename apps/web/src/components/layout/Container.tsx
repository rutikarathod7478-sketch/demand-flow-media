import type { ReactNode } from 'react';
import styles from './Container.module.css';

export type ContainerSize = 'narrow' | 'default' | 'wide';

export interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
  'data-testid'?: string;
}

const SIZE_CLASS_MAP: Record<ContainerSize, string | undefined> = {
  narrow: styles.sizeNarrow,
  default: styles.sizeDefault,
  wide: styles.sizeWide,
};

export function Container({
  children,
  size = 'default',
  className,
  'data-testid': testId,
}: ContainerProps) {
  const classes = [styles.containerRoot, SIZE_CLASS_MAP[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} data-testid={testId}>
      {children}
    </div>
  );
}
