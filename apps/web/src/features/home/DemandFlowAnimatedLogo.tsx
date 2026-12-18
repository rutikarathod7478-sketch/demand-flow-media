'use client';

import { useEffect, useRef } from 'react';

type DemandFlowAnimatedLogoProps = {
  className?: string;
  onFramePulseChange?: (glowOpacity: number) => void;
};

type ParticleSpec = {
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  r: number;
  fill: string;
};

const DURATION_SECONDS = 6.5;
const FALLBACK_FRAME_LENGTH = 1569.51;
const PARTICLE_COUNT = 34;

const PARTICLES: ParticleSpec[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
  const fromMedia = i >= 26;
  const startX = fromMedia
    ? 425 + ((i - 26) / 8) * 270
    : 120 + (i / 26) * 900;
  const startY = fromMedia
    ? 272 + ((i * 23) % 28)
    : 160 + ((i * 37) % 58);
  const angle = (Math.PI * 2 * i) / PARTICLE_COUNT + (i % 3) * 0.25;
  const dist = 55 + (i % 5) * 32;
  return {
    startX,
    startY,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist,
    r: i % 3 === 0 ? 3.5 : 2.2,
    fill: i % 2 === 0 ? '#00FFFF' : '#2E8BFF',
  };
});

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export function DemandFlowAnimatedLogo({
  className,
  onFramePulseChange,
}: DemandFlowAnimatedLogoProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const cyanFrameRef = useRef<SVGPathElement>(null);
  const cyanFrameGlowRef = useRef<SVGPathElement>(null);
  const laserHeadRef = useRef<SVGGElement>(null);
  const demandflowShimmerRef = useRef<SVGRectElement>(null);
  const mediaShimmerRef = useRef<SVGRectElement>(null);
  const particlesGroupRef = useRef<SVGGElement>(null);
  const particleRefs = useRef<Array<SVGCircleElement | null>>([]);
  const pulseCallbackRef = useRef(onFramePulseChange);
  pulseCallbackRef.current = onFramePulseChange;

  useEffect(() => {
    const svgEl = svgRef.current;
    const cyanFrame = cyanFrameRef.current;
    const cyanFrameGlow = cyanFrameGlowRef.current;
    const laserHead = laserHeadRef.current;
    const demandflowShimmer = demandflowShimmerRef.current;
    const mediaShimmer = mediaShimmerRef.current;
    const particlesGroup = particlesGroupRef.current;

    if (
      !svgEl ||
      !cyanFrame ||
      !cyanFrameGlow ||
      !laserHead ||
      !demandflowShimmer ||
      !mediaShimmer ||
      !particlesGroup
    ) {
      return;
    }

    const letterGroups = Array.from(
      svgEl.querySelectorAll<SVGGElement>('[data-df-letter]'),
    );
    const mediaLetterGroups = Array.from(
      svgEl.querySelectorAll<SVGGElement>('[data-df-media-letter]'),
    );
    const stencilSegs = Array.from(
      svgEl.querySelectorAll<SVGGeometryElement>('[data-fx]'),
    );

    const frameLen =
      typeof cyanFrame.getTotalLength === 'function'
        ? cyanFrame.getTotalLength() || FALLBACK_FRAME_LENGTH
        : FALLBACK_FRAME_LENGTH;

    cyanFrame.style.strokeDasharray = `${frameLen}`;
    cyanFrameGlow.style.strokeDasharray = `${frameLen}`;

    const segMeta = stencilSegs.map((el) => {
      const box =
        typeof el.getBBox === 'function'
          ? el.getBBox()
          : { x: 580, y: 200, width: 40, height: 40 };
      return {
        el,
        cx: box.x + box.width / 2,
        cy: box.y + box.height / 2,
        fx: parseFloat(el.dataset.fx || '0'),
        fy: parseFloat(el.dataset.fy || '0'),
        fr: parseFloat(el.dataset.fr || '0'),
      };
    });

    const reducedMotion =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    const renderFrame = (t: number) => {
      const drawT = easeInOutCubic(clamp(t / 1.2));
      const offset = frameLen * (1 - drawT);
      cyanFrame.style.strokeDashoffset = `${offset}`;
      cyanFrameGlow.style.strokeDashoffset = `${offset}`;

      if (t > 0.02 && t < 1.2 && typeof cyanFrame.getPointAtLength === 'function') {
        const pt = cyanFrame.getPointAtLength(drawT * frameLen);
        laserHead.setAttribute('opacity', '1');
        laserHead.setAttribute(
          'transform',
          `translate(${pt.x - 556}, ${pt.y - 122})`,
        );
      } else {
        laserHead.setAttribute('opacity', '0');
      }

      let frameGlowOpacity = 0.22;
      if (t >= 3.2 && t <= 5.2) {
        const pulse = Math.sin((t - 3.2) * Math.PI * 3.5);
        frameGlowOpacity = 0.55 + pulse * 0.35;
      } else if (t > 5.2) {
        const settle = 1 - easeOutCubic(clamp((t - 5.2) / 0.8));
        frameGlowOpacity = 0.22 + settle * 0.45;
      }
      cyanFrameGlow.setAttribute('opacity', frameGlowOpacity.toFixed(3));
      pulseCallbackRef.current?.(frameGlowOpacity);

      letterGroups.forEach((grp, idx) => {
        const start = 0.8 + idx * 0.11;
        const local = clamp((t - start) / 0.72);
        const e = easeOutCubic(local);
        const xShift = (1 - e) * -28;
        const yShift = (1 - e) * 14;
        const skewX = (1 - e) * -14;
        const scale = 0.88 + e * 0.12;
        grp.style.opacity = e.toFixed(3);
        grp.style.transformOrigin = `${60 + idx * 102}px 183px`;
        grp.style.transform = `translate(${xShift.toFixed(2)}px, ${yShift.toFixed(2)}px) skewX(${skewX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      mediaLetterGroups.forEach((grp, idx) => {
        const start = 1.15 + idx * 0.11;
        const local = clamp((t - start) / 0.72);
        const e = easeOutCubic(local);
        const xShift = (1 - e) * -24;
        const yShift = (1 - e) * 14;
        const skewX = (1 - e) * -14;
        const scale = 0.88 + e * 0.12;
        grp.style.opacity = e.toFixed(3);
        grp.style.transformOrigin = `${445 + idx * 62}px 280px`;
        grp.style.transform = `translate(${xShift.toFixed(2)}px, ${yShift.toFixed(2)}px) skewX(${skewX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      if (t >= 2.4 && t <= 3.25) {
        const sT = (t - 2.4) / 0.85;
        const dfX = -100 + sT * 1260;
        const mdX = 320 + sT * 430;
        const op = Math.sin(sT * Math.PI).toFixed(3);
        demandflowShimmer.setAttribute('x', dfX.toFixed(1));
        demandflowShimmer.setAttribute('opacity', op);
        mediaShimmer.setAttribute('x', mdX.toFixed(1));
        mediaShimmer.setAttribute('opacity', op);
      } else {
        demandflowShimmer.setAttribute('opacity', '0');
        mediaShimmer.setAttribute('opacity', '0');
      }

      let fractureAmt = 0;
      let showGlow = false;

      if (t >= 3.2 && t < 4.1) {
        fractureAmt = easeOutCubic(clamp((t - 3.2) / 0.9));
        showGlow = true;
      } else if (t >= 4.1 && t < 5.2) {
        const hover = Math.sin((t - 4.1) * Math.PI * 2.5) * 0.08;
        fractureAmt = 1 + hover;
        showGlow = true;
      } else if (t >= 5.2 && t <= 6.1) {
        const snapT = clamp((t - 5.2) / 0.9);
        fractureAmt = 1 - easeOutBack(snapT);
        showGlow = snapT < 0.45;
      } else {
        fractureAmt = 0;
      }

      segMeta.forEach((m) => {
        if (Math.abs(fractureAmt) > 0.001) {
          const tx = m.fx * fractureAmt;
          const ty = m.fy * fractureAmt;
          const rot = m.fr * fractureAmt;
          m.el.setAttribute(
            'transform',
            `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) rotate(${rot.toFixed(2)}, ${m.cx}, ${m.cy})`,
          );
          if (showGlow) {
            m.el.setAttribute('filter', 'url(#dfIntroFractureGlow)');
          } else {
            m.el.removeAttribute('filter');
          }
        } else {
          m.el.removeAttribute('transform');
          m.el.removeAttribute('filter');
        }
      });

      if (t >= 3.25 && t <= 5.25) {
        const pNorm = (t - 3.25) / 2.0;
        const pOpacity = Math.sin(pNorm * Math.PI) * 0.9;
        particlesGroup.setAttribute('opacity', pOpacity.toFixed(3));
        PARTICLES.forEach((p, idx) => {
          const circle = particleRefs.current[idx];
          if (!circle) return;
          const px = p.startX + p.dx * easeOutCubic(pNorm);
          const py = p.startY + p.dy * easeOutCubic(pNorm);
          circle.setAttribute('cx', px.toFixed(1));
          circle.setAttribute('cy', py.toFixed(1));
        });
      } else {
        particlesGroup.setAttribute('opacity', '0');
      }
    };

    if (reducedMotion) {
      renderFrame(DURATION_SECONDS);
      return;
    }

    renderFrame(0);
    let currentTime = 0;
    let lastTimestamp: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const delta = Math.min(0.1, (timestamp - lastTimestamp) / 1000);
      lastTimestamp = timestamp;
      currentTime = (currentTime + delta) % DURATION_SECONDS;
      renderFrame(currentTime);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 1160 440"
      width={1160}
      height={440}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DemandFlow Media Animated Logo"
    >
      <defs>
        <filter id="dfIntroCyanGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur1" />
          <feGaussianBlur stdDeviation="11" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="dfIntroSparkGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="6" result="b1" />
          <feGaussianBlur stdDeviation="14" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="dfIntroFractureGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.5"
            floodColor="#00FFFF"
            floodOpacity="0.75"
          />
        </filter>

        <linearGradient id="dfIntroShimmerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00FFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#00FFFF" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#00FFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id="dfIntroDemandflowClip">
          <path d="M46 138 H98 C126 138 140 156 140 183 C140 210 126 228 98 228 H46 V210 H96 C113 210 121 199 121 183 C121 167 113 156 96 156 H46 Z" />
          <rect x="46" y="138" width="18" height="36" />
          <rect x="156" y="138" width="70" height="17.5" />
          <rect x="156" y="174.5" width="70" height="17.5" />
          <rect x="156" y="210.5" width="70" height="17.5" />
          <polygon points="244,228 244,138 263,138 295,196 286,214 261,168 261,228" />
          <polygon points="346,228 346,138 327,138 295,196 304,214 329,168 329,228" />
          <polygon points="360,228 398,138 416,138 380,228" />
          <polygon points="456,228 418,138 400,138 436,228" />
          <polygon points="472,228 472,138 490,138 490,228" />
          <polygon points="496,138 548,214 548,228 534,228 484,154 484,138" />
          <polygon points="548,228 548,138 566,138 566,228" />
          <path d="M586 138 H636 C664 138 678 156 678 183 C678 210 664 228 636 228 H586 V210 H634 C651 210 659 199 659 183 C659 167 651 156 634 156 H586 Z" />
          <rect x="694" y="138" width="72" height="17.5" />
          <rect x="694" y="174.5" width="60" height="17.5" />
          <rect x="694" y="174.5" width="18" height="53.5" />
          <rect x="782" y="138" width="18.5" height="62" />
          <rect x="782" y="210.5" width="68" height="17.5" />
          <path d="M904 137 C935 137 954 156 954 183 C954 210 935 229 904 229 C873 229 854 210 854 183 H873 C873 200 885 211 904 211 C923 211 935 200 935 183 C935 166 923 155 904 155 Z" />
          <polygon points="966,138 985,138 1007,208 1018,174 1028,174 1010,228 996,228" />
          <polygon points="1032,174 1044,174 1054,208 1076,138 1095,138 1064,228 1049,228" />
        </clipPath>

        <clipPath id="dfIntroMediaClip">
          <path d="M416 254 H426 L445 289 L464 254 H474 V305 H464 V271 L445 304 L426 271 V305 H416 Z" />
          <rect x="488" y="254" width="52" height="9.5" rx="1" />
          <rect x="488" y="274.5" width="52" height="9.5" rx="1" />
          <rect x="488" y="295.5" width="52" height="9.5" rx="1" />
          <path d="M554 254 H582 C600 254 609 264 609 279.5 C609 295 600 305 582 305 H554 V295.5 H581 C593 295.5 599 289 599 279.5 C599 270 593 263.5 581 263.5 H554 Z" />
          <rect x="622" y="254" width="11" height="51" rx="1" />
          <path d="M647 305 V272 C647 261 654 254 665 254 H682 C693 254 700 261 700 272 V305 H689 V285 H658 V305 Z M658 275 H689 V272 C689 266.5 685.5 263.5 680 263.5 H667 C661.5 263.5 658 266.5 658 272 Z" />
        </clipPath>
      </defs>

      <g>
        <path
          ref={cyanFrameGlowRef}
          d="M556 122 L556 76 L1106 32 L1106 404 L556 360 L556 312"
          fill="none"
          stroke="#00FFFF"
          strokeWidth={14}
          strokeLinecap="square"
          strokeLinejoin="miter"
          opacity={0.22}
          filter="url(#dfIntroCyanGlow)"
          style={{ strokeDasharray: FALLBACK_FRAME_LENGTH, strokeDashoffset: 0 }}
        />
        <path
          ref={cyanFrameRef}
          d="M556 122 L556 76 L1106 32 L1106 404 L556 360 L556 312"
          fill="none"
          stroke="#00FFFF"
          strokeWidth={11}
          strokeLinecap="square"
          strokeLinejoin="miter"
          style={{ strokeDasharray: FALLBACK_FRAME_LENGTH, strokeDashoffset: 0 }}
        />
        <g ref={laserHeadRef} opacity={0} filter="url(#dfIntroSparkGlow)">
          <circle cx={556} cy={122} r={9} fill="#FFFFFF" />
          <circle cx={556} cy={122} r={15} fill="none" stroke="#00FFFF" strokeWidth={3} />
        </g>
      </g>

      <g>
        <g data-df-letter="0">
          <path
            data-fx="-22"
            data-fy="-16"
            data-fr="-5"
            fill="#000078"
            d="M46 138 H98 C126 138 140 156 140 183 C140 210 126 228 98 228 H46 V210 H96 C113 210 121 199 121 183 C121 167 113 156 96 156 H46 Z"
          />
          <rect
            data-fx="-28"
            data-fy="10"
            data-fr="6"
            fill="#000078"
            x={46}
            y={138}
            width={18}
            height={36}
          />
        </g>

        <g data-df-letter="1">
          <rect data-fx="-12" data-fy="-24" data-fr="-4" fill="#000078" x={156} y={138} width={70} height={17.5} />
          <rect data-fx="-20" data-fy="2" data-fr="3" fill="#000078" x={156} y={174.5} width={70} height={17.5} />
          <rect data-fx="-8" data-fy="26" data-fr="-5" fill="#000078" x={156} y={210.5} width={70} height={17.5} />
        </g>

        <g data-df-letter="2">
          <polygon
            data-fx="-14"
            data-fy="-20"
            data-fr="-6"
            fill="#000078"
            points="244,228 244,138 263,138 295,196 286,214 261,168 261,228"
          />
          <polygon
            data-fx="8"
            data-fy="22"
            data-fr="5"
            fill="#000078"
            points="346,228 346,138 327,138 295,196 304,214 329,168 329,228"
          />
        </g>

        <g data-df-letter="3">
          <polygon
            data-fx="-10"
            data-fy="-26"
            data-fr="-7"
            fill="#000078"
            points="360,228 398,138 416,138 380,228"
          />
          <polygon
            data-fx="12"
            data-fy="18"
            data-fr="8"
            fill="#000078"
            points="456,228 418,138 400,138 436,228"
          />
        </g>

        <g data-df-letter="4">
          <polygon
            data-fx="-16"
            data-fy="16"
            data-fr="-5"
            fill="#000078"
            points="472,228 472,138 490,138 490,228"
          />
          <polygon
            data-fx="10"
            data-fy="-22"
            data-fr="6"
            fill="#000078"
            points="496,138 548,214 548,228 534,228 484,154 484,138"
          />
          <polygon
            data-fx="18"
            data-fy="14"
            data-fr="-4"
            fill="#000078"
            points="548,228 548,138 566,138 566,228"
          />
        </g>

        <g data-df-letter="5">
          <path
            data-fx="16"
            data-fy="-24"
            data-fr="5"
            fill="#000078"
            d="M586 138 H636 C664 138 678 156 678 183 C678 210 664 228 636 228 H586 V210 H634 C651 210 659 199 659 183 C659 167 651 156 634 156 H586 Z"
          />
        </g>

        <g data-df-letter="6">
          <rect data-fx="18" data-fy="-20" data-fr="-4" fill="#000078" x={694} y={138} width={72} height={17.5} />
          <rect data-fx="26" data-fy="4" data-fr="6" fill="#000078" x={694} y={174.5} width={60} height={17.5} />
          <rect data-fx="14" data-fy="24" data-fr="-5" fill="#000078" x={694} y={174.5} width={18} height={53.5} />
        </g>

        <g data-df-letter="7">
          <rect data-fx="20" data-fy="-18" data-fr="4" fill="#000078" x={782} y={138} width={18.5} height={62} />
          <rect data-fx="28" data-fy="22" data-fr="-6" fill="#000078" x={782} y={210.5} width={68} height={17.5} />
        </g>

        <g data-df-letter="8">
          <path
            data-fx="24"
            data-fy="-22"
            data-fr="7"
            fill="#000078"
            d="M904 137 C935 137 954 156 954 183 C954 210 935 229 904 229 C873 229 854 210 854 183 H873 C873 200 885 211 904 211 C923 211 935 200 935 183 C935 166 923 155 904 155 Z"
          />
        </g>

        <g data-df-letter="9">
          <polygon
            data-fx="16"
            data-fy="26"
            data-fr="-7"
            fill="#000078"
            points="966,138 985,138 1007,208 1018,174 1028,174 1010,228 996,228"
          />
          <polygon
            data-fx="34"
            data-fy="-18"
            data-fr="8"
            fill="#000078"
            points="1032,174 1044,174 1054,208 1076,138 1095,138 1064,228 1049,228"
          />
        </g>

        <g clipPath="url(#dfIntroDemandflowClip)">
          <rect
            ref={demandflowShimmerRef}
            x={-100}
            y={130}
            width={140}
            height={108}
            fill="url(#dfIntroShimmerGrad)"
            opacity={0}
          />
        </g>
      </g>

      <g>
        <g data-df-media-letter="0">
          <polygon
            data-fx="-20"
            data-fy="16"
            data-fr="-6"
            fill="#000078"
            points="416,305 416,254 426,254 445,289 439,299 426,271 426,305"
          />
          <polygon
            data-fx="-10"
            data-fy="24"
            data-fr="5"
            fill="#000078"
            points="474,305 474,254 464,254 445,289 451,299 464,271 464,305"
          />
        </g>

        <g data-df-media-letter="1">
          <rect data-fx="-14" data-fy="10" data-fr="-4" fill="#000078" x={488} y={254} width={52} height={9.5} rx={1} />
          <rect data-fx="-18" data-fy="22" data-fr="3" fill="#000078" x={488} y={274.5} width={52} height={9.5} rx={1} />
          <rect data-fx="-8" data-fy="30" data-fr="-5" fill="#000078" x={488} y={295.5} width={52} height={9.5} rx={1} />
        </g>

        <g data-df-media-letter="2">
          <path
            data-fx="4"
            data-fy="26"
            data-fr="6"
            fill="#000078"
            d="M554 254 H582 C600 254 609 264 609 279.5 C609 295 600 305 582 305 H554 V295.5 H581 C593 295.5 599 289 599 279.5 C599 270 593 263.5 581 263.5 H554 Z"
          />
        </g>

        <g data-df-media-letter="3">
          <rect data-fx="14" data-fy="24" data-fr="-7" fill="#000078" x={622} y={254} width={11} height={51} rx={1} />
        </g>

        <g data-df-media-letter="4">
          <path
            data-fx="20"
            data-fy="16"
            data-fr="6"
            fill="#000078"
            d="M647 305 V272 C647 261 654 254 665 254 H682 C693 254 700 261 700 272 V305 H689 V285 H658 V305 Z M658 275 H689 V272 C689 266.5 685.5 263.5 680 263.5 H667 C661.5 263.5 658 266.5 658 272 Z"
          />
        </g>

        <g clipPath="url(#dfIntroMediaClip)">
          <rect
            ref={mediaShimmerRef}
            x={320}
            y={248}
            width={90}
            height={66}
            fill="url(#dfIntroShimmerGrad)"
            opacity={0}
          />
        </g>
      </g>

      <g ref={particlesGroupRef} opacity={0}>
        {PARTICLES.map((p, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              particleRefs.current[idx] = el;
            }}
            r={p.r}
            fill={p.fill}
            cx={p.startX}
            cy={p.startY}
          />
        ))}
      </g>
    </svg>
  );
}
