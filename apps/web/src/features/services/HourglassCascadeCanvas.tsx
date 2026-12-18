'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './ServicesOverviewPage.module.css';

export interface HourglassCascadeCanvasProps {
  journeyProgress: number;
}

interface SparkSeed {
  lane: number;
  baseY: number;
  speed: number;
  size: number;
  phase: number;
  isStar: boolean;
}

const THROAT_Y_CENTERS = [0.325, 0.46, 0.595, 0.725] as const;

const SPARK_SEEDS: readonly SparkSeed[] = Array.from({ length: 108 }, (_, i) => {
  // Pseudo-random deterministic distribution concentrated cleanly around the pouring funnel spine
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233) * 19341.123;
  const s3 = Math.sin(i * 39.425) * 28471.719;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  // Gaussian-like bias toward center stream (-1..+1)
  const centeredLane = (r1 + r3 - 1) * 0.92;
  return {
    lane: centeredLane,
    baseY: r2,
    speed: 1.55 + (i % 5) * 0.28,
    size: 0.95 + (i % 4) * 0.42,
    phase: i * 0.67,
    isStar: i % 6 === 0,
  };
});

/** Narrow waist-stream half-width so sparks pour through throat necks without hiding card text. */
function cascadeHalfWidth(yNorm: number): number {
  let maxThroat = 0;
  for (const ty of THROAT_Y_CENTERS) {
    const g = Math.exp(-Math.pow((yNorm - ty) / 0.045, 2));
    if (g > maxThroat) maxThroat = g;
  }
  return 0.048 + maxThroat * 0.068;
}

/** Boost brightness right at the glowing sand throats; soften across middle label text. */
function throatIntensity(yNorm: number): number {
  let peak = 0;
  for (const ty of THROAT_Y_CENTERS) {
    const g = Math.exp(-Math.pow((yNorm - ty) / 0.052, 2));
    if (g > peak) peak = g;
  }
  return 0.36 + peak * 0.64;
}

/**
 * Crisp downward-flowing sparkling starlight cascade rendered inside the hourglass.
 * Driven strictly by vertical scroll progress (0.0 -> 1.0) so sparks visibly pour downward
 * only while scrolling downward, with zero idle auto-looping.
 */
export function HourglassCascadeCanvas({ journeyProgress }: HourglassCascadeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      typeof window === 'undefined' ||
      /jsdom/i.test(window.navigator.userAgent)
    ) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const drawCascade = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const p = reducedMotion ? 0.25 : Math.max(0, Math.min(1, journeyProgress));

      for (const seed of SPARK_SEEDS) {
        // Pour strictly downward through MQL -> HQL -> BANT -> SQL -> Appointment as scroll advances
        const flowPhase = (seed.baseY + p * seed.speed) % 1;
        const py = 0.22 + flowPhase * 0.59;

        const halfW = cascadeHalfWidth(py);
        const shimmerX = Math.sin(p * Math.PI * 8 + seed.phase) * 0.014;
        const px = 0.485 + seed.lane * halfW + shimmerX;

        const drawX = px * w;
        const drawY = py * h;
        const zoneBoost = throatIntensity(py);
        const edgeFade = Math.sin(flowPhase * Math.PI);
        const alpha = Math.min(
          0.98,
          (0.35 + zoneBoost * 0.63) * Math.pow(edgeFade, 0.35),
        );
        const r = seed.size * dpr * (0.85 + zoneBoost * 0.55);

        // Crisp sparkling halo
        const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, r * 3.1);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        grad.addColorStop(0.32, `rgba(186, 230, 253, ${alpha * 0.85})`);
        grad.addColorStop(0.7, `rgba(56, 189, 248, ${alpha * 0.32})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(drawX, drawY, r * 3.1, 0, Math.PI * 2);
        ctx.fill();

        // Crisp pinpoint sparkle core
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.15)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, Math.max(0.7 * dpr, r * 0.55), 0, Math.PI * 2);
        ctx.fill();

        // Subtle 4-point star flare on featured glint grains inside throat zones
        if (seed.isStar && zoneBoost > 0.6) {
          const arm = r * 2.8;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.78})`;
          ctx.lineWidth = 0.8 * dpr;
          ctx.beginPath();
          ctx.moveTo(drawX - arm, drawY);
          ctx.lineTo(drawX + arm, drawY);
          ctx.moveTo(drawX, drawY - arm);
          ctx.lineTo(drawX, drawY + arm);
          ctx.stroke();
        }
      }
    };

    drawCascade();
    window.addEventListener('resize', drawCascade, { passive: true });
    return () => {
      window.removeEventListener('resize', drawCascade);
    };
  }, [journeyProgress, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.hourglassCascadeCanvas}
      aria-hidden="true"
      data-testid="hourglass-cascade-canvas"
    />
  );
}
