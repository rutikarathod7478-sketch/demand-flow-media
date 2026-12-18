import type { ReactNode } from 'react';
import type { SpacingToken } from '@/types/common';
import styles from './Card.module.css';

export interface CardProps {
  children: ReactNode;
  as?: 'div' | 'article' | 'section';
  padding?: SpacingToken;
  elevated?: boolean;
  className?: string;
  'data-testid'?: string;
}

const PAD_MAP: Record<SpacingToken, string | undefined> = {
  none: styles.padNone,
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

export function Card({
  children,
  as: Component = 'div',
  padding = 'md',
  elevated = false,
  className,
  'data-testid': testId,
}: CardProps) {
  const classes = [
    styles.cardRoot,
    PAD_MAP[padding],
    elevated ? styles.elevated : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} data-testid={testId}>
      {children}
    </Component>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={[styles.cardHeader, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={[styles.cardBody, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={[styles.cardFooter, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
