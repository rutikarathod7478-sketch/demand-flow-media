'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { MqlSceneVariant } from './MqlStage3DCanvas';
import styles from './MqlServicesPage.module.css';

const LazyMqlStage3DCanvas = dynamic(
  () => import('./MqlStage3DCanvas').then((mod) => mod.MqlStage3DCanvas),
  { ssr: false },
);

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    /jsdom/i.test(window.navigator.userAgent)
  ) {
    cachedWebGLSupport = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLSupport = Boolean(gl);
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

export interface Mql3DViewportStageProps {
  readonly variant: MqlSceneVariant;
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
  readonly ariaLabel: string;
  readonly children?: React.ReactNode;
}

/**
 * Viewport-windowed 3D stage wrapper: mounts live R3F/Three.js WebGL canvas only
 * while the section is near the viewport (preventing WebGL context exhaustion across
 * 9 sections) and renders an instant frosted 3D CSS glass fallback in SSR/jsdom.
 */
function Fallback3DCenterpiece({ variant }: { readonly variant: MqlSceneVariant }) {
  return (
    <div className={styles.fallbackVisual} aria-hidden="true">
      {variant === 'hero-hourglass' && (
        <svg width="260" height="280" viewBox="0 0 260 280" fill="none">
          <defs>
            <linearGradient
              id="dfHgFluid"
              x1="130"
              y1="68"
              x2="130"
              y2="225"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0878e8" />
              <stop offset="100%" stopColor="#0b4fa8" />
            </linearGradient>
            <linearGradient
              id="dfHgGlass"
              x1="48"
              y1="48"
              x2="212"
              y2="232"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#cfe5ff" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {/* Floating blue & ice bubbles above open rim */}
          <circle cx="88" cy="28" r="6" fill="#0878e8" />
          <circle cx="114" cy="18" r="5" fill="#93c5fd" />
          <circle cx="136" cy="30" r="7" fill="#0b63ce" />
          <circle cx="162" cy="20" r="5.5" fill="#38bdf8" />
          <circle cx="182" cy="38" r="4.5" fill="#bfdbfe" />
          <circle cx="72" cy="44" r="4.5" fill="#60a5fa" />
          {/* Dual-tier crystal/silver pedestal */}
          <ellipse
            cx="130"
            cy="242"
            rx="106"
            ry="20"
            fill="#e6f1ff"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <ellipse
            cx="130"
            cy="230"
            rx="82"
            ry="15"
            fill="#dbeafe"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          {/* Hourglass crystal body */}
          <path
            d="M66 56 C66 108, 118 118, 118 140 C118 162, 70 174, 70 226 L190 226 C190 174, 142 162, 142 140 C142 118, 194 108, 194 56 Z"
            fill="url(#dfHgGlass)"
            stroke="#93c5fd"
            strokeWidth="2.2"
          />
          {/* Top liquid funnel & meniscus */}
          <path
            d="M84 94 Q130 102 176 94 C166 116 138 124 130 140 C122 124 94 116 84 94 Z"
            fill="url(#dfHgFluid)"
            opacity="0.92"
          />
          <ellipse cx="130" cy="94" rx="46" ry="9" fill="#38bdf8" opacity="0.72" />
          {/* Trickle & falling droplets */}
          <line
            x1="130"
            y1="140"
            x2="130"
            y2="162"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="130" cy="172" r="3" fill="#0ea5e9" />
          <circle cx="130" cy="186" r="3.2" fill="#0878e8" />
          <circle cx="130" cy="200" r="3.5" fill="#0878e8" />
          {/* Lower pool */}
          <path
            d="M74 214 Q130 206 186 214 L188 226 Q130 234 72 226 Z"
            fill="url(#dfHgFluid)"
          />
          {/* Top rim */}
          <ellipse
            cx="130"
            cy="56"
            rx="64"
            ry="12"
            fill="rgba(255,255,255,0.48)"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          {/* Crossing orbital tracks & spheres */}
          <ellipse
            cx="130"
            cy="138"
            rx="98"
            ry="26"
            transform="rotate(-18 130 138)"
            stroke="#60a5fa"
            strokeWidth="1.5"
            opacity="0.85"
          />
          <ellipse
            cx="130"
            cy="144"
            rx="102"
            ry="24"
            transform="rotate(16 130 144)"
            stroke="#93c5fd"
            strokeWidth="1.4"
            opacity="0.85"
          />
          <circle cx="42" cy="150" r="7" fill="#0b63ce" />
          <circle cx="218" cy="116" r="6" fill="#38bdf8" />
          <circle cx="212" cy="178" r="7" fill="#0878e8" />
        </svg>
      )}
      {variant === 'problem-sphere' && (
        <svg width="144" height="144" viewBox="0 0 144 144" fill="none">
          <circle
            cx="72"
            cy="72"
            r="56"
            fill="rgba(220, 235, 255, 0.72)"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <circle cx="114" cy="30" r="14" fill="#ef4444" />
          <text x="114" y="35" textAnchor="middle" fill="#ffffff" fontWeight="700">
            !
          </text>
        </svg>
      )}
      {variant === 'result-growth' && (
        <svg width="180" height="128" viewBox="0 0 180 128" fill="none">
          <rect x="16" y="78" width="22" height="38" rx="4" fill="#dcebff" />
          <rect x="48" y="62" width="22" height="54" rx="4" fill="#64b5f6" />
          <rect x="80" y="42" width="22" height="74" rx="4" fill="#3b9eff" />
          <rect x="112" y="20" width="22" height="96" rx="4" fill="#0878e8" />
          <path d="M18 72 Q86 44 156 12" stroke="#0878e8" strokeWidth="5" />
        </svg>
      )}
      {variant === 'cta-rocket' && (
        <svg width="128" height="148" viewBox="0 0 128 148" fill="none">
          <path
            d="M64 16 C82 40, 86 76, 78 104 L50 104 C42 76, 46 40, 64 16 Z"
            fill="#ffffff"
            stroke="#0878e8"
            strokeWidth="2.5"
          />
          <path
            d="M64 16 C73 28, 79 44, 81 58 L47 58 C49 44, 55 28, 64 16 Z"
            fill="#0878e8"
          />
          <path d="M56 106 L64 134 L72 106 Z" fill="#fb923c" />
        </svg>
      )}
      {variant === 'faq-question' && (
        <span className={styles.fallbackQuestionGlyph}>?</span>
      )}
    </div>
  );
}

export function Mql3DViewportStage({
  variant,
  scrollProgress,
  reducedMotion,
  ariaLabel,
  children,
}: Mql3DViewportStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(variant === 'hero-hourglass');
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      setIsMobile(window.matchMedia('(max-width: 767px)').matches);
    }
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '280px 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <figure
      ref={hostRef}
      className={styles.stage3DHost}
      aria-label={ariaLabel}
      data-testid={`mql-3d-${variant}`}
    >
      <span className={`${styles.glassOrbFloat} ${styles.orbPosA}`} aria-hidden="true" />
      <span className={`${styles.glassOrbFloat} ${styles.orbPosB}`} aria-hidden="true" />

      {webglReady && inView ? (
        <div className={styles.canvasLayer} aria-hidden="true">
          <LazyMqlStage3DCanvas
            variant={variant}
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            onContextLost={() => setWebglReady(false)}
          />
        </div>
      ) : (
        <Fallback3DCenterpiece variant={variant} />
      )}

      <div className={styles.stageOverlayLayer}>{children}</div>
    </figure>
  );
}
