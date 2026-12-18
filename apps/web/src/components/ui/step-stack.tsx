'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import styles from './step-stack.module.css';

export type Step = {
  /**
   * The card's face. Rendered both plain and filled with the rising light tint via
   * `--step-bg`, `--step-ink`, `--step-mute`, `--step-accent`, and `--step-track`.
   */
  content: ReactNode;
  /** What screen readers hear for this step. */
  label: string;
};

type Props = {
  steps: Step[];
  /** The giant line that slides behind the deck. */
  marquee?: string;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** The light: a card rises filled with it and it drains away as the card lands. */
  tint?: string;
  /** Text colour on a card while it is filled with the light. */
  tintInk?: string;
  /** How far a card is curled back as it comes up, in degrees from bottom to top edge. */
  curl?: number;
  /** How lively the springs are: 0 settles smoothly, 1 overshoots and sways. */
  bounce?: number;
  /** Optional backdrop layers inside the pinned screen under the marquee and cards. */
  children?: ReactNode;
  marqueeClassName?: string;
  className?: string;
  ariaLabelledBy?: string;
  testId?: string;
};

const SEG = 16;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Face({ step }: { step: Step }) {
  const mask =
    'radial-gradient(circle at 50% 0%, #000 calc(var(--fill) * 130% - 22%), transparent calc(var(--fill) * 130% - 4%))';

  return (
    <>
      <div className={styles.faceLayer}>{step.content}</div>
      <div
        className={styles.faceLayer}
        style={
          {
            '--step-bg': 'var(--tint)',
            '--step-ink': 'var(--tint-ink)',
            '--step-mute': 'color-mix(in srgb, var(--tint-ink) 78%, transparent)',
            '--step-accent': 'var(--tint-ink)',
            '--step-track': 'color-mix(in srgb, var(--tint-ink) 32%, transparent)',
            maskImage: mask,
            WebkitMaskImage: mask,
          } as CSSProperties
        }
      >
        {step.content}
      </div>
      <span
        className={styles.faceOverlay}
        style={{
          background: 'linear-gradient(0deg, transparent 35%, rgba(10, 37, 64, 0.5))',
          opacity: 'var(--sh)',
        }}
      />
      <span
        className={styles.faceOverlay}
        style={{
          backgroundColor: 'rgba(10, 37, 64, 0.28)',
          opacity: 'var(--dim)',
        }}
      />
    </>
  );
}

function Strip({ step, k }: { step: Step; k: number }) {
  const top = 1 - (k + 1) / SEG;
  const bottom = k / SEG;
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;

  return (
    <div
      className={styles.stripSegment}
      style={{
        bottom: k === 0 ? 0 : '100%',
        height: k === 0 ? `${100 / SEG}%` : '100%',
        transform: k === 0 ? undefined : 'rotateX(calc(var(--c) * 1deg))',
      }}
    >
      <div
        className={styles.stripSlice}
        style={{
          top: `${-(SEG - 1 - k) * 100}%`,
          height: `${SEG * 100}%`,
          clipPath: `inset(${pct(top)} 0 ${pct(bottom)} 0)`,
        }}
      >
        <Face step={step} />
      </div>
      {k + 1 < SEG && <Strip step={step} k={k + 1} />}
    </div>
  );
}

export function StepStack({
  steps,
  marquee = 'How It Works',
  length = 5,
  aspect = 1.12,
  radius = 24,
  tint = '#0b63ce',
  tintInk = '#ffffff',
  curl = 110,
  bounce = 0.5,
  children,
  marqueeClassName = '',
  className = '',
  ariaLabelledBy,
  testId,
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const settings = useRef({ aspect, curl, bounce });

  useEffect(() => {
    settings.current = { aspect, curl, bounce };
  });

  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    if (!sec || !pane) return;

    const els = Array.from(pane.querySelectorAll<HTMLDivElement>('[data-step]'));
    const band = pane.querySelector<HTMLDivElement>('[data-band]');
    const unit = pane.querySelector<HTMLSpanElement>('[data-unit]');
    const deck = pane.querySelector<HTMLDivElement>('[data-deck]');
    const reduced =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    const n = els.length;
    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const spreadSpring = { x: reduced ? 1 : 0, v: 0 };
    const lean = { x: 0, v: 0 };
    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;

    const layout = () => {
      W = pane.clientWidth || 1024;
      H = pane.clientHeight || 768;
      const { aspect: currentAspect } = settings.current;
      const w =
        W < 640
          ? Math.min(W * 0.72, 300, (H * 0.4) / currentAspect)
          : Math.min(W * 0.22, 310, (H * 0.41) / currentAspect);
      size = { w, h: w * currentAspect };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(800, W * 0.9)}px`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl: currentCurl, bounce: currentBounce } = settings.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced ? 0.96 : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 6));
      pane.style.setProperty('--p', P.toFixed(4));
      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      const FIRST = 0.05;
      const LAST = 0.66;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.09, GAP * 0.72);

      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - currentBounce * 0.55);
      const sub = Math.max(1, Math.ceil(dt / 0.008));
      els.forEach((_, i) => {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        if (!s) return;
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      });

      const spreadGoal = reduced ? 1 : smooth(clamp((P - 0.72) / 0.16));
      const spreadC = 2 * Math.sqrt(k) * (1 - currentBounce * 0.35);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        spreadSpring.v +=
          (k * (spreadGoal - spreadSpring.x) - spreadC * spreadSpring.v) * h;
        spreadSpring.x += spreadSpring.v * h;
      }
      const spread = clamp(spreadSpring.x, 0, 1.06);

      const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1) * (1 - clamp(spread));
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        lean.v += (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
        lean.x += lean.v * h;
      }

      const isMobileSpread = W < 640;
      const rowGap = isMobileSpread ? 8 : W >= 1100 ? 14 : W >= 860 ? 10 : 6;
      let rowScale = 1;
      if (isMobileSpread) {
        const cols = 2;
        const rows = Math.ceil(n / cols);
        const targetW = (W - 32 - rowGap) / cols;
        const maxGridH = H * 0.62;
        const targetH = (maxGridH - (rows - 1) * rowGap) / rows;
        rowScale = Math.min(
          0.85,
          targetW / Math.max(1, size.w),
          targetH / Math.max(1, size.h),
        );
      } else {
        const rowMaxW = Math.min(W - 40, 1440);
        const targetW = (rowMaxW - Math.max(0, n - 1) * rowGap) / Math.max(1, n);
        rowScale = Math.min(0.95, targetW / Math.max(1, size.w));
      }

      els.forEach((el, i) => {
        const s = spring[i];
        if (!s) return;
        const x = clamp(s.x, -0.1, 1.15);
        const up = clamp(x);
        if (x <= 0.001 && !reduced) {
          el.style.visibility = 'hidden';
          return;
        }
        el.style.visibility = 'visible';

        let over = 0;
        for (let j = i + 1; j < n; j++) {
          over += clamp(spring[j]?.x ?? 0);
        }
        const back = over;
        const rest = up * (1 - Math.min(1, back));

        const sway = Math.sin(clock * 0.8 + i * 1.7);
        const stackY =
          (1 - x) * (H / 2 + size.h * 0.95) - back * size.h * 0.056 + sway * 3 * rest;
        const stackScale = 1 - back * 0.045;

        let targetRowX = 0;
        let targetRowY = 0;
        if (isMobileSpread) {
          const cols = 2;
          const rows = Math.ceil(n / cols);
          const col = i % cols;
          const row = Math.floor(i / cols);
          const visualW = size.w * rowScale;
          const visualH = size.h * rowScale;
          targetRowX = (col - (cols - 1) / 2) * (visualW + rowGap);
          targetRowY =
            (row - (rows - 1) / 2) * (visualH + rowGap) +
            size.h * (1 - rowScale) * 0.5 -
            H * 0.03;
        } else {
          const visualW = size.w * rowScale;
          targetRowX = (i - (n - 1) / 2) * (visualW + rowGap);
          targetRowY = size.h * (1 - rowScale) * 0.35;
        }

        const spreadFactor = clamp(spread);
        const tx = spread * targetRowX;
        const y = stackY * (1 - spreadFactor) + targetRowY * spreadFactor;
        const z = Math.sin(Math.PI * up) * 60 * (1 - spreadFactor);
        const rx = (12 * (1 - up) + lean.x * 8 * up) * (1 - spreadFactor);
        const rz =
          ((i % 2 ? 1 : -1) * 7 * (1 - up) ** 1.5 +
            Math.sin(clock * 0.6 + i * 1.3) * 0.8 * rest) *
          (1 - spreadFactor);
        const scale = stackScale * (1 - spread) + rowScale * spread;

        el.style.zIndex = String(i + 1);
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        const bend = reduced ? 0 : currentCurl * (1 - up) ** 1.4;
        el.style.setProperty('--c', (bend / (SEG - 1)).toFixed(3));
        const flat = bend < 0.3;
        const child0 = el.children[0] as HTMLElement | undefined;
        const child1 = el.children[1] as HTMLElement | undefined;
        if (child0) child0.style.visibility = flat ? 'hidden' : '';
        if (child1) child1.style.visibility = flat ? '' : 'hidden';
        el.style.setProperty('--sh', Math.min(0.45, bend / 180).toFixed(3));
        el.style.setProperty(
          '--dim',
          (Math.min(0.24, back * 0.055) * (1 - spreadFactor)).toFixed(3),
        );
        el.style.setProperty(
          '--fill',
          (reduced ? 0 : 1 - smooth(clamp((x - 0.45) / 0.5))).toFixed(3),
        );
      });

      if (band) {
        const bx = -(((P * W * 2.4 + clock * 24) % unitW) + unitW);
        band.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      }

      if (visible && !reduced) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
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
            { rootMargin: '100px' },
          )
        : null;
    io?.observe(sec);

    layout();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            layout();
            wake();
          })
        : null;
    ro?.observe(pane);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        layout();
        wake();
      });
    }

    wake();

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
    };
  }, [steps.length]);

  return (
    <section
      ref={section}
      aria-labelledby={ariaLabelledBy}
      data-testid={testId}
      className={[styles.stepStackSection, className].filter(Boolean).join(' ')}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className={styles.stickyPanel}
        style={
          {
            '--tint': tint,
            '--tint-ink': tintInk,
            '--radius': `${radius}px`,
            '--p': 0,
          } as CSSProperties
        }
      >
        {children}

        <div aria-hidden="true" className={styles.marqueeBandWrap}>
          <div
            data-band
            className={[styles.marqueeBand, marqueeClassName].filter(Boolean).join(' ')}
          >
            {[0, 1, 2, 3, 4].map((u) => (
              <span
                key={u}
                data-unit={u === 0 ? '' : undefined}
                className={styles.marqueeUnit}
              >
                {marquee}
                <span className={styles.marqueeDot} />
              </span>
            ))}
          </div>
        </div>

        <div data-deck className={styles.deckRoot} aria-hidden="true">
          {steps.map((step, i) => (
            <div
              key={i}
              data-step
              className={styles.stepSlot}
              style={{ visibility: 'hidden' }}
            >
              <div className={styles.stripsLayer}>
                <Strip step={step} k={0} />
              </div>
              <div className={styles.flatFaceLayer} style={{ visibility: 'hidden' }}>
                <Face step={step} />
              </div>
            </div>
          ))}
        </div>

        <ol className={styles.srOnlyList}>
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default StepStack;
