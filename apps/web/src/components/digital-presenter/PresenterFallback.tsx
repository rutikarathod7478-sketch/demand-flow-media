'use client';

import styles from './PresenterFallback.module.css';

export interface PresenterFallbackProps {
  reason?: string;
  activeCaption?: string | null;
}

export function PresenterFallback({ reason, activeCaption }: PresenterFallbackProps) {
  return (
    <div
      className={styles.fallbackBox}
      role="region"
      aria-label="Digital Presenter Accessible Fallback"
      data-testid="presenter-fallback"
    >
      <span className={styles.badge}>2D Accessible Guide Mode</span>
      <h3 className={styles.title}>DemandFlow Digital Guide</h3>
      <p className={styles.reason}>
        {reason ??
          '3D rendering is unavailable on this device. Manual section walkthroughs and AI Q&A remain fully available below.'}
      </p>
      {activeCaption ? (
        <p className={styles.reason} data-testid="fallback-caption">
          {activeCaption}
        </p>
      ) : null}
    </div>
  );
}
