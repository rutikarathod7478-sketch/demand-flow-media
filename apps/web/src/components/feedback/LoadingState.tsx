import styles from './LoadingState.module.css';

export interface SkeletonBlockProps {
  variant?: 'lineShort' | 'lineFull' | 'block';
  className?: string;
}

const SKELETON_VARIANT_MAP = {
  lineShort: styles.lineShort,
  lineFull: styles.lineFull,
  block: styles.block,
} as const;

export function SkeletonBlock({ variant = 'lineFull', className }: SkeletonBlockProps) {
  const classes = [styles.skeleton, SKELETON_VARIANT_MAP[variant], className]
    .filter(Boolean)
    .join(' ');
  return <span className={classes} aria-hidden="true" />;
}

export interface LoadingStateProps {
  label?: string;
  lines?: number;
  className?: string;
}

export function LoadingState({
  label = 'Loading content...',
  lines = 2,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={[styles.loadingContainer, className].filter(Boolean).join(' ')}
    >
      <p className={styles.label}>{label}</p>
      <SkeletonBlock variant="lineShort" />
      {Array.from({ length: lines }).map((_, idx) => (
        <SkeletonBlock key={idx} variant="lineFull" />
      ))}
    </div>
  );
}
