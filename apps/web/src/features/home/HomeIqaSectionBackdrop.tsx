'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './HomeIqaSectionBackdrop.module.css';

export type HomeIqaBackdropVariant = 'waveA' | 'waveB' | 'waveC';

export interface HomeIqaSectionBackdropProps {
  readonly variant?: HomeIqaBackdropVariant;
  readonly flipX?: boolean;
  readonly priority?: boolean;
  readonly testId?: string;
}

const WAVE_SRC_MAP: Record<HomeIqaBackdropVariant, string> = {
  waveA: '/images/services/iqa-faq-bg.jpg',
  waveB: '/images/services/iqa-problem-bg.jpg',
  waveC: '/images/services/iqa-result-bg.jpg',
};

/**
 * Isolated per-section sculpted icy-blue 3D background for the homepage.
 * Animates only its own GPU-composited backdrop layers in response to up/down
 * scroll progress and pointer movement inside a strictly contained backdrop box
 * (`pointer-events: none; contain: layout style paint`), never affecting any
 * section content or any other page.
 */
export function HomeIqaSectionBackdrop({
  variant = 'waveA',
  flipX = false,
  priority = false,
  testId = 'home-iqa-section-backdrop',
}: HomeIqaSectionBackdropProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const waveLayerRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const archPrimaryRef = useRef<HTMLDivElement | null>(null);
  const archSecondaryRef = useRef<HTMLDivElement | null>(null);
  const ringPrimaryRef = useRef<HTMLDivElement | null>(null);
  const ringSecondaryRef = useRef<HTMLDivElement | null>(null);
  const sweepRef = useRef<HTMLDivElement | null>(null);
  const sphereFarRef = useRef<HTMLSpanElement | null>(null);
  const sphereMidRef = useRef<HTMLSpanElement | null>(null);
  const sphereNearRef = useRef<HTMLSpanElement | null>(null);
  const sphereAccentRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const backdropEl = backdropRef.current;
    if (
      !backdropEl ||
      reducedMotion ||
      typeof window === 'undefined' ||
      /jsdom/i.test(window.navigator.userAgent)
    ) {
      return;
    }

    const sectionEl = backdropEl.closest('section') ?? backdropEl.parentElement;
    if (!sectionEl) return;

    const clamp = (v: number, min = 0, max = 1) =>
      Math.min(max, Math.max(min, v));

    let visible = true;
    let running = false;
    let rafId = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY || window.pageYOffset || 0;

    let targetP = 0;
    let currentP = 0;
    let targetPhase = (lastScrollY || 0) * 0.0022;
    let currentPhase = targetPhase;
    let targetVel = 0;
    let currentVel = 0;
    let targetMx = 0;
    let currentMx = 0;
    let targetMy = 0;
    let currentMy = 0;

    const applyTransforms = (
      p: number,
      vel: number,
      phase: number,
      mx: number,
      my: number,
    ) => {
      if (waveLayerRef.current) {
        const rx = p * 6.5 - vel * 3.8 - my * 6.5;
        const ry = -p * 4.5 + mx * 7;
        const tx = -mx * 26 + p * 14;
        const ty = -p * 56 - vel * 18 - my * 22;
        const tz = p * -30;
        waveLayerRef.current.style.transform = `perspective(1150px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(1.18)`;
      }

      if (sheenRef.current) {
        const tx = mx * 85 + p * 48;
        const ty = my * 65 - p * 42;
        sheenRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px)`;
      }

      if (archPrimaryRef.current) {
        const tx = -p * 60 + mx * 38;
        const ty = p * 84 + vel * 20 + my * 28;
        const tz = -36 + p * 56;
        const rx = p * 16 + vel * 8 - my * 13;
        const ry = -p * 14 + mx * 14;
        const rz = p * 18 + phase * 14;
        archPrimaryRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      if (archSecondaryRef.current) {
        const tx = p * 54 - mx * 34;
        const ty = -p * 76 - vel * 18 - my * 26;
        const tz = -58 - p * 44;
        const rx = -p * 14 - vel * 7 + my * 12;
        const ry = p * 16 - mx * 13;
        const rz = -p * 16 - phase * 14;
        archSecondaryRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      if (ringPrimaryRef.current) {
        const tx = -p * 48 + mx * 52;
        const ty = -p * 86 - vel * 26 + my * 44;
        const tz = p * 78;
        const rx = 56 + p * 24 + vel * 12 - my * 22;
        const ry = -18 + p * 22 + mx * 24;
        const rz = p * 44 + phase * 38;
        ringPrimaryRef.current.style.transform = `perspective(1000px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      if (ringSecondaryRef.current) {
        const tx = p * 42 - mx * 46;
        const ty = p * 76 + vel * 24 - my * 38;
        const tz = p * 60;
        const rx = 62 - p * 26 - vel * 12 + my * 20;
        const ry = 22 - p * 20 - mx * 22;
        const rz = -p * 48 - phase * 44;
        ringSecondaryRef.current.style.transform = `perspective(1000px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      if (sweepRef.current) {
        const tx = mx * 24;
        const ty = p * 64 + my * 18;
        const rx = p * 14 + vel * 6 - my * 10;
        const rz = -7 + p * 6 + mx * 4;
        sweepRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, -24px) rotateZ(${rz.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      }

      if (sphereFarRef.current) {
        const tx = p * 28 - mx * 20;
        const ty = p * 78 - my * 18;
        const tz = -85 + p * 42;
        const s = 1 + p * 0.14;
        sphereFarRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${s.toFixed(3)})`;
      }

      if (sphereMidRef.current) {
        const tx = -p * 38 + mx * 40;
        const ty = -p * 96 - vel * 28 + my * 32;
        const tz = 28 + p * 54;
        const s = 1 + p * 0.18;
        sphereMidRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${s.toFixed(3)})`;
      }

      if (sphereNearRef.current) {
        const tx = p * 44 + mx * 54;
        const ty = -p * 124 - vel * 34 + my * 42;
        const tz = 56 + p * 68;
        const s = 1 + p * 0.22;
        sphereNearRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${s.toFixed(3)})`;
      }

      if (sphereAccentRef.current) {
        const tx = -p * 32 - mx * 36;
        const ty = p * 82 + vel * 24 - my * 30;
        const tz = 36 + p * 46;
        const s = 1 - p * 0.14;
        sphereAccentRef.current.style.transform = `perspective(1100px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${s.toFixed(3)})`;
      }
    };

    const computeScrollTarget = () => {
      const vh = Math.max(1, window.innerHeight || 1);
      const rect = sectionEl.getBoundingClientRect();
      const raw = (vh - rect.top) / (vh + Math.max(1, rect.height));
      targetP = clamp((raw - 0.5) * 2, -1, 1);

      const nowScrollY = window.scrollY || window.pageYOffset || 0;
      targetPhase = nowScrollY * 0.0022;
      const dy = nowScrollY - lastScrollY;
      lastScrollY = nowScrollY;
      if (Math.abs(dy) > 0.1) {
        targetVel = clamp(dy / 22, -1, 1);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      computeScrollTarget();

      const posEase = 1 - Math.exp(-dt * 12);
      const velEase = 1 - Math.exp(-dt * 8);
      targetVel *= Math.exp(-dt * 6.5);

      currentP += (targetP - currentP) * posEase;
      currentPhase += (targetPhase - currentPhase) * posEase;
      currentVel += (targetVel - currentVel) * velEase;
      currentMx += (targetMx - currentMx) * posEase;
      currentMy += (targetMy - currentMy) * posEase;

      applyTransforms(currentP, currentVel, currentPhase, currentMx, currentMy);

      const active =
        visible &&
        (Math.abs(targetP - currentP) > 0.0005 ||
          Math.abs(targetPhase - currentPhase) > 0.0005 ||
          Math.abs(currentVel) > 0.001 ||
          Math.abs(targetVel) > 0.001 ||
          Math.abs(targetMx - currentMx) > 0.0005 ||
          Math.abs(targetMy - currentMy) > 0.0005);

      if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      computeScrollTarget();
      wake();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!visible) return;
      const vw = Math.max(1, window.innerWidth || 1);
      const vh = Math.max(1, window.innerHeight || 1);
      targetMx = clamp((event.clientX / vw - 0.5) * 2, -1, 1);
      targetMy = clamp((event.clientY / vh - 0.5) * 2, -1, 1);
      wake();
    };

    const handlePointerReset = () => {
      targetMx = 0;
      targetMy = 0;
      wake();
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const first = entries[0];
              if (first) {
                visible = first.isIntersecting;
                if (visible) {
                  computeScrollTarget();
                  wake();
                }
              }
            },
            { rootMargin: '160px' },
          )
        : null;
    io?.observe(sectionEl);

    computeScrollTarget();
    currentP = targetP;
    currentPhase = targetPhase;
    applyTransforms(currentP, 0, currentPhase, 0, 0);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerReset, { passive: true });
    window.addEventListener('blur', handlePointerReset);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerReset);
      window.removeEventListener('blur', handlePointerReset);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={backdropRef}
      className={styles.backdropRoot}
      aria-hidden="true"
      data-testid={testId}
    >
      <div ref={waveLayerRef} className={styles.bgWaveLayer}>
        <Image
          src={WAVE_SRC_MAP[variant]}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          className={`${styles.bgWaveImg} ${flipX ? styles.bgWaveImgFlipped : ''}`}
        />
      </div>

      <div className={styles.contrastVeil} />

      <div className={styles.scene3DLayer}>
        <div ref={sheenRef} className={styles.studioLightSheen} />
        <div ref={archPrimaryRef} className={styles.glassArchPrimary} />
        <div ref={archSecondaryRef} className={styles.glassArchSecondary} />
        <div ref={ringPrimaryRef} className={styles.glassRingPrimary} />
        <div ref={ringSecondaryRef} className={styles.glassRingSecondary} />
        <div ref={sweepRef} className={styles.glassSweepCurve} />

        <span ref={sphereFarRef} className={`${styles.bgGlassSphere} ${styles.sphereBokehTop}`} />
        <span ref={sphereMidRef} className={`${styles.bgGlassSphere} ${styles.sphereMid}`} />
        <span ref={sphereNearRef} className={`${styles.bgGlassSphere} ${styles.sphereNear}`} />
        <span ref={sphereAccentRef} className={`${styles.bgGlassSphere} ${styles.sphereAccent}`} />
      </div>

      <div className={styles.edgeBlendMist} />
    </div>
  );
}
