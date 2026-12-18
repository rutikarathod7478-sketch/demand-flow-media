'use client';

import { useCallback, useEffect, useRef } from 'react';
import { DemandFlowAnimatedLogo } from './DemandFlowAnimatedLogo';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './IntroShowcase.module.css';

type IntroShowcaseProps = {
  /**
   * Optional MP4/WebM video path placed under `apps/web/public/videos/`
   * (e.g. `/videos/intro-showcase.mp4`). When omitted, plays the kinetic
   * DemandFlow Media animated SVG motion sequence.
   */
  videoSrc?: string;
};

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export function IntroShowcase({ videoSrc }: IntroShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const cornerBrandRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<SVGSVGElement>(null);
  const frameAuraRef = useRef<SVGCircleElement>(null);

  const handleFramePulseChange = useCallback((glowOpacity: number) => {
    const aura = frameAuraRef.current;
    if (aura) {
      aura.setAttribute('opacity', (0.35 + glowOpacity * 0.55).toFixed(3));
    }
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    const anchor = anchorRef.current;
    const frame = frameRef.current;
    if (!sec || !anchor || !frame) return;

    const brandSlot = document.querySelector<HTMLElement>(
      '[data-testid="navbar-brand-slot"]',
    );
    const brandImg = brandSlot?.querySelector<HTMLElement>('img');
    const reduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    if (reduced) {
      if (brandSlot) brandSlot.style.opacity = '1';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const introH = Math.max(1, sec.offsetHeight);
      const scrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const rawProgress = clamp(scrollY / (introH * 0.92));
      const p = smoothstep(rawProgress);

      const fade = String(Math.max(0, 1 - rawProgress * 1.9));
      if (cornerBrandRef.current) cornerBrandRef.current.style.opacity = fade;
      if (ambientRef.current) ambientRef.current.style.opacity = fade;

      const anchorRect = anchor.getBoundingClientRect();
      const targetEl = brandImg ?? brandSlot;
      const targetRect = targetEl?.getBoundingClientRect();

      if (!targetRect || targetRect.width === 0 || anchorRect.width === 0) {
        frame.style.transform = '';
        frame.style.opacity = '1';
        if (brandSlot) brandSlot.style.opacity = rawProgress >= 0.85 ? '1' : '0';
        return;
      }

      if (rawProgress <= 0.001) {
        sec.style.zIndex = '';
        frame.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        frame.style.opacity = '1';
        if (brandSlot) brandSlot.style.opacity = '0';
        return;
      }

      if (rawProgress >= 0.999) {
        sec.style.zIndex = '';
        frame.style.opacity = '0';
        if (brandSlot) brandSlot.style.opacity = '1';
        return;
      }

      sec.style.zIndex = '110';

      const originCenterX = anchorRect.left + anchorRect.width / 2;
      const originCenterY = anchorRect.top + anchorRect.height / 2;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      const deltaX = targetCenterX - originCenterX;
      const deltaY = targetCenterY - originCenterY;

      // Animated SVG viewBox spans 1160px where the logo paths + cyan frame span 1060px (~91.4%).
      const targetScale = targetRect.width / 0.914 / anchorRect.width;
      const currentX = deltaX * p;
      const currentY = deltaY * p;
      const currentScale = 1 + (targetScale - 1) * p;

      frame.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0px) scale(${currentScale.toFixed(4)})`;

      const handoff = clamp((rawProgress - 0.82) / 0.16);
      frame.style.opacity = String(1 - handoff);
      if (brandSlot) {
        brandSlot.style.opacity = String(handoff);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      sec.style.zIndex = '';
      if (brandSlot) brandSlot.style.opacity = '';
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.introShowcase}
      aria-label="DemandFlow Media Animated Showcase"
      data-testid="intro-showcase"
    >
      <HomeIqaSectionBackdrop variant="waveA" priority />
      <svg
        ref={ambientRef}
        className={styles.ambientBackdrop}
        viewBox="0 0 1200 675"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="dfIntroAmbientCyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00FFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="dfIntroAmbientBlueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0055FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0055FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle
          ref={frameAuraRef}
          cx={840}
          cy={338}
          r={240}
          fill="url(#dfIntroAmbientCyanGlow)"
          opacity={0.471}
        />
        <circle cx={310} cy={320} r={190} fill="url(#dfIntroAmbientBlueGlow)" opacity={0.5} />
        <g>
          <circle className={styles.ambientNode} cx={140} cy={140} r={2.5} fill="#00BFFF" style={{ animationDelay: '0s' }} />
          <circle className={styles.ambientNode} cx={260} cy={540} r={3} fill="#000078" opacity={0.25} style={{ animationDelay: '1.4s' }} />
          <circle className={styles.ambientNode} cx={510} cy={110} r={2} fill="#00FFFF" style={{ animationDelay: '2.3s' }} />
          <circle className={styles.ambientNode} cx={1060} cy={120} r={3.5} fill="#00FFFF" style={{ animationDelay: '0.7s' }} />
          <circle className={styles.ambientNode} cx={1090} cy={530} r={2.5} fill="#0077FF" style={{ animationDelay: '3.1s' }} />
          <circle className={styles.ambientNode} cx={720} cy={575} r={2} fill="#00FFFF" style={{ animationDelay: '1.9s' }} />
          <circle className={styles.ambientNode} cx={880} cy={95} r={2.2} fill="#00AFFF" style={{ animationDelay: '2.8s' }} />
          <circle className={styles.ambientNode} cx={95} cy={390} r={2} fill="#000078" opacity={0.2} style={{ animationDelay: '0.4s' }} />
        </g>
      </svg>
      <div ref={cornerBrandRef} className={styles.cornerBrand} aria-hidden="true">
        <span className={styles.brandTop}>DemandFlow</span>
        <span className={styles.brandVertical}>.Media</span>
      </div>

      <div className={styles.mediaStage}>
        <div ref={anchorRef} className={styles.mediaAnchor}>
          <div ref={frameRef} className={styles.mediaFrame}>
            {videoSrc ? (
              <video
                className={styles.mediaElement}
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                aria-label="DemandFlow Media introductory brand video"
              />
            ) : (
              <DemandFlowAnimatedLogo
                className={styles.mediaElement}
                onFramePulseChange={handleFramePulseChange}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
