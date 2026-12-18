'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { QualificationStageConfig, QualificationStageId } from './services.data';
import styles from './ServicesOverviewPage.module.css';

export interface StageSectionProps {
  stage: QualificationStageConfig;
  index: number;
  isActive: boolean;
  onEnterSection: (stageId: QualificationStageId) => void;
}

/**
 * Isolated vertical qualification stage section.
 * Computes local scroll progress (0.0 -> 1.0) strictly for its own DOM container
 * so animation state never leaks across adjacent sections.
 */
export function StageSection({
  stage,
  index,
  isActive,
  onEnterSection,
}: StageSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [localProgress, setLocalProgress] = useState<number>(0.5);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof window === 'undefined') return;

    if (reducedMotion) {
      setLocalProgress(0.5);
      return;
    }

    let rafId = 0;

    const measureSection = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      const vh = window.innerHeight || 800;
      const span = Math.max(1, vh + rect.height);
      const raw = (vh - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, Number(raw.toFixed(4))));

      setLocalProgress((prev) => (Math.abs(prev - clamped) < 0.005 ? prev : clamped));

      const focalAnchor = vh * 0.45;
      if (rect.top <= focalAnchor && rect.bottom >= focalAnchor * 0.65) {
        onEnterSection(stage.id);
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(measureSection);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof window.IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            onScrollOrResize();
          }
        },
        { threshold: [0, 0.25, 0.5, 0.75] },
      );
      observer.observe(node);
    }

    measureSection();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [onEnterSection, reducedMotion, stage.id]);

  // Isolated per-section scroll 3D transform: visibly slide in from left on scroll down
  // and tuck cleanly back inside to the left when scrolling back up.
  const entryProgress = reducedMotion
    ? 1
    : Math.max(0, Math.min(1, (localProgress - 0.06) / 0.36));
  const smoothEntry = entryProgress * entryProgress * (3 - 2 * entryProgress);
  const cardSlideX = Number((-(1 - smoothEntry) * 180).toFixed(2));
  const cardYawY = Number(((1 - smoothEntry) * 10).toFixed(2));
  const cardScale = Number((0.95 + smoothEntry * 0.05).toFixed(3));
  const cardOpacity = Number(smoothEntry.toFixed(3));
  const centered = localProgress - 0.5;
  const cardTiltX = Number((centered * 6).toFixed(2));
  const cardDepthZ = Number((Math.sin(localProgress * Math.PI) * 14).toFixed(2));

  const sectionStyle = {
    '--stage-progress': localProgress,
    '--stage-slide-x': `${cardSlideX}px`,
    '--stage-yaw-y': `${cardYawY}deg`,
    '--stage-scale': cardScale,
    '--stage-opacity': cardOpacity,
    '--stage-tilt-x': `${cardTiltX}deg`,
    '--stage-depth-z': `${cardDepthZ}px`,
    '--stage-index': index,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      id={`stage-${stage.id}`}
      style={sectionStyle}
      className={`${styles.stageSection} ${isActive ? styles.stageSectionActive : ''}`}
      aria-labelledby={`stage-heading-${stage.id}`}
      data-testid={`stage-section-${stage.id}`}
    >
      <article className={styles.stageCard}>
        <div className={styles.stageCardTop}>
          <span className={styles.stageNumberPill}>{stage.stageNumber}</span>
          <span className={styles.stageCodeBadge}>{stage.code}</span>
          <span className={styles.stageShortLabel}>{stage.shortLabel}</span>
        </div>

        <h2 id={`stage-heading-${stage.id}`} className={styles.stageTitle}>
          {stage.title}
        </h2>

        <p className={styles.stageSummary}>{stage.summary}</p>

        <div className={styles.stageFocusNote}>{stage.focusPoint}</div>

        <div className={styles.servicesPillGroup} aria-label={`${stage.code} Services`}>
          {stage.services.map((service) => (
            <span
              key={service.label}
              id={service.anchorId}
              className={styles.serviceChip}
            >
              {service.label}
            </span>
          ))}
        </div>

        <ul className={styles.stageDeliverables}>
          {stage.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className={styles.stageCardFooter}>
          <Link href="/contact-us" className={styles.stageCtaLink}>
            Discuss {stage.code} Program &rarr;
          </Link>
          <span className={styles.stageProgressTrack} aria-hidden="true">
            <span className={styles.stageProgressFill} />
          </span>
        </div>
      </article>

      {/* Clean horizontal divider separating this vertical stage section */}
      <div
        className={styles.sectionDivider}
        role="separator"
        aria-hidden="true"
        data-testid={`stage-divider-${stage.id}`}
      />
    </section>
  );
}
