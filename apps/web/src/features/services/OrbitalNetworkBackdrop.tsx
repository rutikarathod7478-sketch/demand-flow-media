'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import styles from './OrbitalNetworkBackdrop.module.css';

const LazyOrbitalNetworkCanvas = dynamic(
  () => import('./OrbitalNetworkCanvas').then((mod) => mod.OrbitalNetworkCanvas),
  { ssr: false },
);

let cachedWebGLCheck: boolean | null = null;

function hasWebGL(): boolean {
  if (cachedWebGLCheck !== null) return cachedWebGLCheck;
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    /jsdom/i.test(window.navigator.userAgent)
  ) {
    cachedWebGLCheck = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLCheck = Boolean(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl'),
    );
    return cachedWebGLCheck;
  } catch {
    cachedWebGLCheck = false;
    return false;
  }
}

export interface OrbitalNetworkBackdropProps {
  readonly targetStage: number;
  readonly reducedMotion: boolean;
}

/**
 * Reusable persistent 3D Intelligent Orbital Network background component.
 * Stays mounted behind all 9 vertical sections, transforming seamlessly via WebGL
 * as scroll progresses while keeping foreground readability crisp.
 */
export function OrbitalNetworkBackdrop({
  targetStage,
  reducedMotion,
}: OrbitalNetworkBackdropProps) {
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    setWebglReady(hasWebGL());
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      setIsMobile(window.matchMedia('(max-width: 767px)').matches);
    }
  }, []);

  return (
    <div
      className={styles.persistentBackdrop}
      data-testid="iqa-orbital-backdrop"
      data-orbital-stage={targetStage.toFixed(2)}
      aria-hidden="true"
    >
      <div className={styles.lightRays} />

      {webglReady ? (
        <div className={styles.canvasMount}>
          <LazyOrbitalNetworkCanvas
            targetStage={targetStage}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            onContextLost={() => setWebglReady(false)}
          />
        </div>
      ) : (
        <div className={styles.fallbackOrbitWrap}>
          <svg viewBox="0 0 360 360" className={styles.fallbackOrbitSvg} fill="none">
            <circle
              cx="180"
              cy="180"
              r="140"
              stroke="#64b5f6"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="162"
              ry="72"
              transform="rotate(-24 180 180)"
              stroke="#0878e8"
              strokeWidth="1.4"
              opacity="0.55"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="116"
              ry="152"
              transform="rotate(28 180 180)"
              stroke="#38bdf8"
              strokeWidth="1.2"
              opacity="0.45"
            />
            <circle cx="90" cy="112" r="8" fill="#ffffff" stroke="#0878e8" />
            <circle cx="282" cy="144" r="10" fill="#dcebff" stroke="#0878e8" />
            <circle cx="218" cy="296" r="7" fill="#ffffff" stroke="#38bdf8" />
          </svg>
        </div>
      )}

      <div className={styles.stageReadabilityVeil} />
    </div>
  );
}
