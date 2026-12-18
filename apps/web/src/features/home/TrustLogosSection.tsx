'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './TrustLogosSection.module.css';

const CLIENT_LOGOS = [
  { id: 'avaya', name: 'Avaya', src: '/images/clients/avaya.webp' },
  { id: 'microsoft', name: 'Microsoft', src: '/images/clients/microsoft.png' },
  { id: 'mitel', name: 'Mitel', src: '/images/clients/mitel.png' },
  { id: 'ringcentral', name: 'RingCentral', src: '/images/clients/ringcentral.png' },
  { id: 'oracle', name: 'Oracle', src: '/images/clients/oracle.png' },
  { id: 'vonage', name: 'Vonage', src: '/images/clients/vonage.png' },
] as const;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export function TrustLogosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage) return;

    const reduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    if (reduced) return;

    let rafId = 0;
    let visible = true;
    let running = false;
    let then = performance.now();
    let smoothedP = -1;
    let driftX = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;

      const rect = sec.getBoundingClientRect();
      const stageH = stage.clientHeight || 520;
      const stageW = stage.clientWidth || 1200;
      const totalScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
      const targetP = clamp(-rect.top / totalScroll);
      smoothedP =
        smoothedP < 0
          ? targetP
          : smoothedP + (targetP - smoothedP) * (1 - Math.exp(-dt * 8));

      const orbitProgress = clamp(smoothedP / 0.56);
      const lineBlend = smoothstep(clamp((smoothedP - 0.56) / 0.22));
      const marqueeScrollProgress = clamp((smoothedP - 0.78) / 0.22);

      if (lineBlend > 0.92) {
        driftX += dt * 58;
      } else {
        driftX *= Math.max(0, 1 - dt * 8);
      }

      const n = CLIENT_LOGOS.length;
      const totalCards = n + 1;
      const centerSlotIndex = 3;
      const rx = Math.min(stageW * 0.34, 340);
      const ry = Math.min(stageH * 0.28, 175);
      const sampleCardW = cardRefs.current[0]?.offsetWidth || (stageW < 640 ? 168 : 208);
      const gap = stageW < 640 ? 16 : 24;
      const pitch = Math.max(sampleCardW + gap, (stageW + sampleCardW + 96) / totalCards);
      const loopW = totalCards * pitch;
      const totalShift = marqueeScrollProgress * (pitch * 2.2) + driftX;

      if (ringsRef.current) {
        const ringOpacity = clamp(1 - lineBlend * 1.3);
        const ringScale = 1 - 0.16 * lineBlend;
        ringsRef.current.style.width = `${(rx * 2).toFixed(1)}px`;
        ringsRef.current.style.height = `${(ry * 2).toFixed(1)}px`;
        ringsRef.current.style.opacity = String(ringOpacity);
        ringsRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      }

      if (centerRef.current) {
        const centerLineBaseX = (centerSlotIndex - (totalCards - 1) / 2) * pitch;
        const centerWrappedX =
          ((((centerLineBaseX - totalShift + loopW / 2) % loopW) + loopW) % loopW) -
          loopW / 2;
        const centerX =
          (lineBlend > 0.94 ? centerWrappedX : centerLineBaseX) * lineBlend;
        const centerY = Math.sin(orbitProgress * Math.PI * 4) * 5 * (1 - lineBlend);
        const centerRot = Math.sin(orbitProgress * Math.PI * 2) * 2.5 * (1 - lineBlend);
        const centerScale = 1.08 * (1 - lineBlend) + 1 * lineBlend;

        let centerOpacity = 1;
        if (lineBlend > 0.94) {
          const edgeDist = Math.abs(centerX) - stageW * 0.44;
          if (edgeDist > 0) {
            centerOpacity = clamp(1 - edgeDist / 90);
          }
        }

        centerRef.current.style.zIndex = lineBlend > 0.8 ? '3' : '12';
        centerRef.current.style.opacity = centerOpacity.toFixed(3);
        centerRef.current.style.transform = `translate3d(${centerX.toFixed(1)}px, ${centerY.toFixed(1)}px, 0) rotate(${centerRot.toFixed(2)}deg) scale(${centerScale.toFixed(4)})`;
      }

      cardRefs.current.forEach((card, i) => {
        if (!card) return;

        const baseAngle = (i / n) * Math.PI * 2 - Math.PI / 2;
        const angle = baseAngle + orbitProgress * Math.PI * 1.45;
        const orbitX = Math.cos(angle) * rx;
        const orbitY = Math.sin(angle) * ry;
        const depth = 0.5 + 0.5 * Math.sin(angle);
        const orbitScale = 0.86 + 0.18 * depth;
        const orbitRot = Math.cos(angle) * 6;

        const slotIdx = i < centerSlotIndex ? i : i + 1;
        const lineBaseX = (slotIdx - (totalCards - 1) / 2) * pitch;
        const rawWrapped =
          ((((lineBaseX - totalShift + loopW / 2) % loopW) + loopW) % loopW) - loopW / 2;
        const lineX = lineBlend > 0.94 ? rawWrapped : lineBaseX;

        const x = orbitX * (1 - lineBlend) + lineX * lineBlend;
        const y = orbitY * (1 - lineBlend);
        const scale = orbitScale * (1 - lineBlend) + 1 * lineBlend;
        const rot = orbitRot * (1 - lineBlend);

        let opacity = 1;
        if (lineBlend > 0.94) {
          const edgeDist = Math.abs(x) - stageW * 0.44;
          if (edgeDist > 0) {
            opacity = clamp(1 - edgeDist / 90);
          }
        }

        card.style.zIndex = lineBlend > 0.8 ? '3' : String(Math.round(depth * 20) + 1);
        card.style.opacity = opacity.toFixed(3);
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      });

      if (visible) {
        rafId = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const first = entries[0];
              if (first) {
                visible = first.isIntersecting;
                wake();
              }
            },
            { rootMargin: '120px' },
          )
        : null;
    io?.observe(sec);

    wake();

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.trustSection}
      aria-label="Client and Partner Showcase"
      data-testid="trust-logos-section"
    >
      <div className={styles.stickyPanel}>
        <HomeIqaSectionBackdrop variant="waveA" flipX />
        <div className={styles.header}>
          <p className={styles.label}>Client &amp; Partner Showcase</p>
          <h2 className={styles.heading}>Trusted by Global Enterprise Brands</h2>
          <p className={styles.note}>
            Enterprise technology leaders engaged across B2B demand and pipeline programs
          </p>
        </div>

        <div ref={stageRef} className={styles.stageViewport}>
          <div ref={ringsRef} className={styles.orbitRings} aria-hidden="true">
            <div className={styles.orbitRingOuter} />
            <div className={styles.orbitRingInner} />
          </div>

          <div className={styles.cardsAnchor}>
            <div
              ref={centerRef}
              className={`${styles.logoCard} ${styles.centerEmblem}`}
              aria-hidden="true"
            >
              <Image
                src="/images/brand/demandflow-logo.svg"
                alt=""
                width={140}
                height={48}
                className={styles.logoImage}
              />
            </div>
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={client.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={styles.logoCard}
              >
                <Image
                  src={client.src}
                  alt={client.name}
                  width={160}
                  height={48}
                  className={styles.logoImage}
                />
              </div>
            ))}
          </div>
        </div>

        <p className={styles.phaseHint}>
          Scroll to orbit client brands around DemandFlow Media and stream into the
          showcase line
        </p>
      </div>

      <div className={styles.reducedRow} aria-hidden="true">
        {CLIENT_LOGOS.map((client) => (
          <div key={`${client.id}-reduced`} className={styles.reducedCard}>
            <Image
              src={client.src}
              alt=""
              width={140}
              height={42}
              className={styles.logoImage}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
