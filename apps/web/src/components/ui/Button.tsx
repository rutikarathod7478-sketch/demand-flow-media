import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { SizeVariant } from '@/types/common';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: SizeVariant;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_MAP: Record<ButtonVariant, string | undefined> = {
  primary: styles.variantPrimary,
  secondary: styles.variantSecondary,
  ghost: styles.variantGhost,
};

const SIZE_MAP: Record<SizeVariant, string | undefined> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.buttonBase,
    VARIANT_MAP[variant],
    SIZE_MAP[size],
    fullWidth ? styles.fullWidth : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      <span>{children}</span>
    </button>
  );
}
