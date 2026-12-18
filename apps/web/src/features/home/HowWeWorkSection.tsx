'use client';

import { useEffect, useRef, useState } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './HowWeWorkSection.module.css';

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortTitleLead: string;
  shortTitleAccent: string;
  copy: string;
  mockupTitle: string;
  mockupBadge: string;
  mockupCta: string;
  checklist: readonly string[];
}

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: 'market-signal-mapping',
    step: '01.',
    title: 'Step 1: Market and Signal Mapping',
    shortTitleLead: 'Market and',
    shortTitleAccent: 'Signal Mapping',
    copy: 'Define your Total Addressable Market, calibrate ICP attributes, and configure intent topics. We baseline pipeline velocity KPIs, not lead volume.',
    mockupTitle: 'Market & Signal Map',
    mockupBadge: 'Step 01',
    mockupCta: 'Configure Intent Topics →',
    checklist: [
      'Total Addressable Market scope',
      'ICP attribute calibration',
      'Pipeline velocity KPI baseline',
    ],
  },
  {
    id: 'buying-group-id',
    step: '02.',
    title: 'Step 2: Buying Group Identification',
    shortTitleLead: 'Buying Group',
    shortTitleAccent: 'Identification',
    copy: 'Map the committee inside each target account. Identify economic buyers, technical evaluators, and champions. Enrich with verified direct-dial and email data.',
    mockupTitle: 'Buying Committee',
    mockupBadge: 'Step 02',
    mockupCta: 'Enrich Committee Data →',
    checklist: [
      'Economic buyers & evaluators',
      'Champions & internal blockers',
      'Verified direct-dial & email',
    ],
  },
  {
    id: 'signal-iqa-scoring',
    step: '03.',
    title: 'Step 3: Signal Monitoring and IQA Scoring',
    shortTitleLead: 'Signal Monitoring &',
    shortTitleAccent: 'IQA Scoring',
    copy: 'Monitor intent signals continuously across the target universe. Score accounts on signal strength, recency, velocity, and ICP fit. Accounts that cross the threshold become IQAs.',
    mockupTitle: 'IQA Scoring Engine',
    mockupBadge: 'Step 03',
    mockupCta: 'Qualify Active IQAs →',
    checklist: [
      'Continuous intent monitoring',
      'Strength, recency & velocity',
      'IQA threshold qualification',
    ],
  },
  {
    id: 'multichannel-engagement',
    step: '04.',
    title: 'Step 4: Multi-Channel Engagement',
    shortTitleLead: 'Multi-Channel',
    shortTitleAccent: 'Engagement',
    copy: 'Orchestrate role-specific outreach across email, phone, LinkedIn, and programmatic channels. Messaging ties back to the specific signal that triggered the account, not a generic sequence.',
    mockupTitle: 'Signal Outreach',
    mockupBadge: 'Step 04',
    mockupCta: 'Activate Buying Group →',
    checklist: [
      'Email, phone & LinkedIn tracks',
      'Programmatic ABM delivery',
      'Signal-triggered messaging',
    ],
  },
  {
    id: 'sal-handoff-crm',
    step: '05.',
    title: 'Step 5: SAL Handoff and CRM Delivery',
    shortTitleLead: 'SAL Handoff &',
    shortTitleAccent: 'CRM Delivery',
    copy: 'Qualified accounts route into your CRM with full context: signal source, buying group contacts, engagement history, and verified data. Sales accepts or rejects against the SAL criteria you agreed on.',
    mockupTitle: 'SAL CRM Delivery',
    mockupBadge: 'Step 05',
    mockupCta: 'Sync Qualified SALs →',
    checklist: [
      'Signal source & engagement log',
      'Verified buying group contacts',
      'Agreed SAL acceptance criteria',
    ],
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export function HowWeWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightStageRef = useRef<HTMLDivElement>(null);
  const titleDockRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const stepNameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const reduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    if (reduced) return;

    const n = WORKFLOW_STAGES.length;
    let rafId = 0;
    let visible = true;
    let running = false;
    let smoothedP = -1;
    let smoothedIntro = -1;
    let then = performance.now();
    let lastActive = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1200;

      if (rect.height <= 0) {
        if (visible) {
          rafId = requestAnimationFrame(frame);
        } else {
          running = false;
        }
        return;
      }

      const totalScroll = Math.max(1, sec.offsetHeight - vh);
      const targetP = clamp(-rect.top / totalScroll);
      const targetIntro = clamp(
        (vh * 0.58 - rect.top) / (vh * 0.58 + totalScroll * 0.16),
      );

      smoothedP =
        smoothedP < 0
          ? targetP
          : smoothedP + (targetP - smoothedP) * (1 - Math.exp(-dt * 10));
      smoothedIntro =
        smoothedIntro < 0
          ? targetIntro
          : smoothedIntro + (targetIntro - smoothedIntro) * (1 - Math.exp(-dt * 10));

      // Phase A: "HOW WE WORK" zooms forward toward viewer, then docks cleanly in the upper-right corner strip
      if (titleDockRef.current) {
        const surge = smoothstep(clamp(smoothedIntro / 0.42));
        const dock = smoothstep(clamp((smoothedIntro - 0.42) / 0.58));

        const dockedScale = 0.42;
        const titleScale =
          dock < 0.01
            ? 1 + 0.14 * surge
            : (1 + 0.14 * surge) * (1 - dock) + dockedScale * dock;
        const titleZ = 95 * surge * (1 - dock);

        const stageEl = rightStageRef.current;
        const stageW = stageEl?.clientWidth || vw * 0.52;
        const stageH = stageEl?.clientHeight || vh * 0.68;
        const padLeft = stageEl
          ? parseFloat(window.getComputedStyle(stageEl).paddingLeft) || 0
          : 0;
        const usableW = Math.max(0, stageW - padLeft);
        const titleW = titleDockRef.current.offsetWidth || 420;
        const titleH = titleDockRef.current.offsetHeight || 180;
        const targetCornerX =
          vw >= 768 ? Math.max(16, usableW - titleW * dockedScale - 28) : 0;
        const targetCornerY =
          vw >= 768 ? -(stageH * 0.5 - titleH * 0.5 * dockedScale) : -vh * 0.18;
        const cornerX = dock * targetCornerX;
        const cornerY = dock * targetCornerY;

        titleDockRef.current.style.opacity = (1 - dock * 0.06).toFixed(3);
        titleDockRef.current.style.transform = `translate3d(${cornerX.toFixed(
          1,
        )}px, ${cornerY.toFixed(1)}px, ${titleZ.toFixed(1)}px) scale(${titleScale.toFixed(
          4,
        )})`;
        titleDockRef.current.style.setProperty('--title-dock', dock.toFixed(3));
      }

      // Phase B: Cards & Stepwise Names sync after "HOW WE WORK" docks cleanly to the corner
      const stageTimeline = clamp((smoothedP - 0.08) / 0.92);
      const rawPos = stageTimeline * (n - 1);
      const baseIndex = Math.min(n - 1, Math.floor(rawPos));
      const frac = rawPos - baseIndex;
      const easedFrac = smoothstep(clamp((frac - 0.14) / 0.72));
      const easedPos = Math.min(n - 1, baseIndex + easedFrac);

      const roundedActive = Math.min(n - 1, Math.max(0, Math.round(easedPos)));
      if (roundedActive !== lastActive) {
        lastActive = roundedActive;
        setActiveStep(roundedActive);
      }

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const d = i - easedPos;
        const absD = Math.abs(d);
        const opacity = clamp(1 - absD * 1.35);
        const translateY = d * 68;
        const scale = 1 - Math.min(0.08, absD * 0.05);

        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = opacity > 0.5 ? '4' : d < 0 ? '2' : '3';
        card.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
        card.style.transform = `translate3d(0px, ${translateY.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`;
      });

      const stepReveal = smoothstep(clamp((smoothedIntro - 0.48) / 0.38));

      stepNameRefs.current.forEach((node, i) => {
        if (!node) return;
        const d = i - easedPos;
        const absD = Math.abs(d);
        // Strict single-step window: zero overlap between adjacent step names
        const focus = smoothstep(clamp(1 - absD * 2.15));

        // Emerges from deep inside screen (-160px Z) -> Surges out of laptop (+150px Z, 1.16x scale)
        let zDepth = -160 + focus * 310;
        let stepScale = 0.72 + focus * 0.44;
        let stepY = d * 42;
        let rotateX = -d * 13;

        if (d < 0) {
          const exitT = clamp(-d * 2.15);
          zDepth = 150 + exitT * 95;
          stepScale = 1.16 + exitT * 0.14;
          stepY = -exitT * 30;
          rotateX = exitT * 11;
        }

        const opacity = focus * stepReveal;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = focus > 0.5 ? '6' : '2';
        node.style.transform = `translate3d(0px, ${stepY.toFixed(
          1,
        )}px, ${zDepth.toFixed(1)}px) rotateX(${rotateX.toFixed(
          2,
        )}deg) scale(${stepScale.toFixed(4)})`;
        node.style.setProperty('--step-pop', focus.toFixed(3));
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

  const jumpToStage = (index: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const secTop = sec.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
    const stageRatio =
      index === 0 ? 0.08 : 0.08 + (index / (WORKFLOW_STAGES.length - 1)) * 0.92;
    const targetScrollY = secTop + stageRatio * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className={styles.howSection}
      aria-labelledby="how-we-work-heading"
      data-testid="how-we-work-section"
    >
      <div className={styles.stickyViewport}>
        <HomeIqaSectionBackdrop variant="waveC" />
        <h2 id="how-we-work-heading" className={styles.srHeading}>
          How We Work: From Signal to SAL.
        </h2>

        <div className={styles.stageGrid}>
          <div className={styles.leftColumn}>
            <div className={styles.cardSlotViewport}>
              {WORKFLOW_STAGES.map((stage, idx) => (
                <article
                  key={stage.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={styles.stageCard}
                  data-testid={`how-stage-${stage.id}`}
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                >
                  <div className={styles.cardTop}>
                    <h3 className={styles.cardTitle}>{stage.title}</h3>
                    <span className={styles.cardStepNumber}>{stage.step}</span>
                    <p className={styles.cardCopy}>{stage.copy}</p>
                  </div>

                  <div className={styles.cardBottom}>
                    <div className={styles.miniMockup}>
                      <div className={styles.mockupHeader}>
                        <span className={styles.mockupLabel}>{stage.mockupTitle}</span>
                        <span className={styles.mockupTag}>{stage.mockupBadge}</span>
                      </div>
                      <div className={styles.mockupBarMuted} />
                      <div className={styles.mockupBarShort} />
                      <div className={styles.mockupPrimaryBtn}>{stage.mockupCta}</div>
                      <ul className={styles.mockupChecklist}>
                        {stage.checklist.map((item) => (
                          <li key={item} className={styles.mockupCheckRow}>
                            <span className={styles.mockupTick} aria-hidden="true">
                              <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M5 13L9 17L19 7"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.stepIndicators} aria-label="Workflow steps">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <button
                  key={`${stage.id}-pill`}
                  type="button"
                  className={`${styles.stepPill} ${
                    activeStep === idx ? styles.stepPillActive : ''
                  }`}
                  onClick={() => jumpToStage(idx)}
                  aria-label={`View stage ${idx + 1}: ${stage.title}`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={rightStageRef}
            className={styles.rightPerspectiveStage}
            aria-hidden="true"
          >
            <div
              ref={titleDockRef}
              className={styles.titleHeroDock}
              data-testid="how-title-zoom-dock"
            >
              <span className={styles.giantLine}>
                <span className={styles.giantWord}>HOW</span>
                <span className={styles.giantWord}>WE</span>
              </span>
              <span className={styles.giantLine}>WORK</span>
            </div>

            <div className={styles.stepZoomDeck}>
              {WORKFLOW_STAGES.map((stage, idx) => (
                <div
                  key={`${stage.id}-zoom-name`}
                  ref={(el) => {
                    stepNameRefs.current[idx] = el;
                  }}
                  className={styles.stepZoomItem}
                  data-testid={`how-step-zoom-${idx}`}
                  style={{ opacity: 0 }}
                >
                  <span className={styles.stepZoomName}>
                    {stage.shortTitleLead}{' '}
                    <span className={styles.stepZoomAccent}>
                      {stage.shortTitleAccent}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
