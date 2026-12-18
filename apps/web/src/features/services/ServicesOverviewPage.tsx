'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { HourglassShowcase } from './HourglassShowcase';
import { QUALIFICATION_STAGES, type QualificationStageId } from './services.data';
import { StageSection } from './StageSection';
import styles from './ServicesOverviewPage.module.css';

export { DEMANDFLOW_SERVICES, type ServiceOfferingDetail } from './services.data';

const STAGE_SCROLL_SNAP: Record<QualificationStageId, number> = {
  mql: 0,
  hql: 0.25,
  bant: 0.5,
  sql: 0.75,
  appointment: 1,
};

export function ServicesOverviewPage() {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState<QualificationStageId>('mql');
  const [journeyProgress, setJourneyProgress] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return;

    let rafId = 0;

    const measureJourneyScroll = () => {
      rafId = 0;
      const el = journeyRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      const viewportH = window.innerHeight || 800;
      const scrollableSpan = Math.max(1, rect.height - viewportH * 0.72);
      const passed = Math.max(0, viewportH * 0.22 - rect.top);
      const clamped = Math.max(
        0,
        Math.min(1, Number((passed / scrollableSpan).toFixed(4))),
      );

      setJourneyProgress((prev) => (Math.abs(prev - clamped) < 0.004 ? prev : clamped));
    };

    const scheduleMeasure = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(measureJourneyScroll);
    };

    measureJourneyScroll();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  const handleEnterSection = useCallback((stageId: QualificationStageId) => {
    setActiveStage(stageId);
  }, []);

  const handleJumpToStage = useCallback((stageId: QualificationStageId) => {
    setActiveStage(stageId);
    setJourneyProgress(STAGE_SCROLL_SNAP[stageId]);
    if (typeof document !== 'undefined') {
      const target = document.getElementById(`stage-${stageId}`);
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  return (
    <div className={styles.pageWrapper} data-testid="services-scroll-3d-page">
      {/* Crisp Airy Light Hero */}
      <header
        className={styles.heroHeader}
        aria-labelledby="services-hero-heading"
        data-testid="services-hero-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" priority testId="services-iqa-backdrop-hero" />
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <span className={styles.brandBadge}>
              <Image
                src="/images/brand/demandflow-logo.svg"
                alt="DemandFlow Media logo"
                width={20}
                height={20}
              />
              <span>DemandFlow Media · Lead Qualification Journey</span>
            </span>

            <h1 id="services-hero-heading" className={styles.heroTitle}>
              From Signal Capture to Confirmed Sales Appointments
            </h1>

            <p className={styles.heroSubtitle}>
              Scroll through our five qualification stages as our unbroken 3D glass
              hourglass guides demand from MQL reach and HQL nurturing to BANT readiness,
              SQL handoff, and Business Growth.
            </p>

            <nav className={styles.stageJumpNav} aria-label="Qualification Stages">
              {QUALIFICATION_STAGES.map((stage) => {
                const isSelected = stage.id === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleJumpToStage(stage.id)}
                    className={`${styles.stageJumpPill} ${
                      isSelected ? styles.stageJumpPillActive : ''
                    }`}
                  >
                    <span className={styles.stageJumpNum}>{stage.stageNumber}</span>
                    <span>{stage.code}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Five Vertical Sections + Sticky Unbroken 3D Scroll-Driven Hourglass */}
      <section className={styles.journeySection} aria-label="Qualification journey stages">
        <div className={styles.journeyBackdropTrack} aria-hidden="true">
          <div className={styles.journeyBackdropViewport}>
            <HomeIqaSectionBackdrop
              variant="waveB"
              flipX
              testId="services-iqa-backdrop-journey"
            />
          </div>
        </div>
        <div className={styles.container}>
          <div ref={journeyRef} className={styles.journeyGrid}>
          <div
            className={styles.stagesColumn}
            aria-label="Five Qualification Stage Sections"
            data-testid="vertical-stages-column"
          >
            {QUALIFICATION_STAGES.map((stage, index) => (
              <StageSection
                key={stage.id}
                stage={stage}
                index={index}
                isActive={activeStage === stage.id}
                onEnterSection={handleEnterSection}
              />
            ))}
          </div>

          <div className={styles.hourglassColumn}>
            <HourglassShowcase
              activeStage={activeStage}
              journeyProgress={journeyProgress}
              onSelectStage={handleJumpToStage}
            />
          </div>
          </div>
        </div>
      </section>

      {/* Full-Width Editorial Bottom CTA matching Homepage Final CTA */}
      <section
        className={styles.bottomCtaSection}
        aria-labelledby="services-bottom-cta-heading"
        data-testid="services-bottom-cta"
      >
        <HomeIqaSectionBackdrop variant="waveC" testId="services-iqa-backdrop-cta" />
        <div className={styles.bottomCtaInner}>
          <div className={styles.bottomCtaEditorialRow}>
            <div className={styles.bottomCtaHeadlineCol}>
              <h2 id="services-bottom-cta-heading" className={styles.bottomCtaTitle}>
                <span className={styles.bottomCtaHeadingLine}>
                  Ready to Connect Your Funnel to{' '}
                </span>
                <span className={styles.bottomCtaHeadingHighlight}>
                  Qualified Sales Meetings?
                </span>
              </h2>
              <p className={styles.bottomCtaCopy}>
                Align MQL outreach, HQL nurturing, BANT qualification, and SQL delivery
                under one measurable DemandFlow Media program.
              </p>
            </div>

            <div className={styles.bottomCtaActionCol}>
              <Link href="/contact-us" className={styles.bottomCtaUnderlineLink}>
                <span>Schedule a Consultation</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className={styles.bottomCtaArrow}
                >
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
