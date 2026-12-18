import type { ReactNode } from 'react';
import styles from './Typography.module.css';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface HeadingProps {
  children: ReactNode;
  level?: HeadingLevel;
  size?: HeadingSize;
  id?: string;
  className?: string;
  'data-testid'?: string;
}

const HEADING_SIZE_MAP: Record<HeadingSize, string | undefined> = {
  sm: styles.headingSm,
  md: styles.headingMd,
  lg: styles.headingLg,
  xl: styles.headingXl,
  '2xl': styles.heading2xl,
};

export function Heading({
  children,
  level = 2,
  size = 'md',
  id,
  className,
  'data-testid': testId,
}: HeadingProps) {
  const Tag = `h${level}` as const;
  const classes = [styles.headingBase, HEADING_SIZE_MAP[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag id={id} className={classes} data-testid={testId}>
      {children}
    </Tag>
  );
}

export type TextVariant = 'body' | 'muted' | 'caption' | 'mono';

export interface TextProps {
  children: ReactNode;
  as?: 'p' | 'span' | 'div' | 'label';
  variant?: TextVariant;
  className?: string;
  'data-testid'?: string;
}

const TEXT_VARIANT_MAP: Record<TextVariant, string | undefined> = {
  body: styles.textBody,
  muted: styles.textMuted,
  caption: styles.textCaption,
  mono: styles.textMono,
};

export function Text({
  children,
  as: Component = 'p',
  variant = 'body',
  className,
  'data-testid': testId,
}: TextProps) {
  const classes = [styles.textBase, TEXT_VARIANT_MAP[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} data-testid={testId}>
      {children}
    </Component>
  );
}
