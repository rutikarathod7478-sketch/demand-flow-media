import type { ReactNode } from 'react';
import type { SpacingToken } from '@/types/common';
import styles from './Section.module.css';

export interface SectionProps {
  children: ReactNode;
  as?: 'section' | 'div' | 'article';
  spacing?: SpacingToken;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
  'data-testid'?: string;
}

const SPACING_CLASS_MAP: Record<SpacingToken, string | undefined> = {
  none: styles.spacingNone,
  sm: styles.spacingSm,
  md: styles.spacingMd,
  lg: styles.spacingLg,
};

export function Section({
  children,
  as: Component = 'section',
  spacing = 'md',
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  'data-testid': testId,
}: SectionProps) {
  const classes = [styles.sectionRoot, SPACING_CLASS_MAP[spacing], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={classes}
      data-testid={testId}
    >
      {children}
    </Component>
  );
}
