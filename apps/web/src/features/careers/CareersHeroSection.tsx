'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './CareersHeroSection.module.css';

export interface CareersHeroSectionProps {
  onSeeHowWeWork: () => void;
}

export function CareersHeroSection({ onSeeHowWeWork }: CareersHeroSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.heroSection}
        aria-labelledby="careers-hero-heading"
        data-testid="careers-hero-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" priority testId="careers-iqa-backdrop-hero" />
        <div className={styles.inner}>
          <motion.div
            className={styles.copyCol}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>Careers at DemandFlow Media</span>

            <h1 id="careers-hero-heading" className={styles.heading}>
              Help B2B teams find buyers while they are still deciding
            </h1>

            <p className={styles.supporting}>
              We have served B2B revenue teams since 2020. We are a focused team that
              likes clear numbers, plain talk and work a sales team can use the same
              day.
            </p>

            <div className={styles.ctaRow}>
              <a
                href="mailto:hr@demandflowmedia.com"
                className={styles.ctaButton}
                data-testid="careers-resume-cta"
              >
                <span>Send us your resume</span>
              </a>
              <button
                type="button"
                onClick={onSeeHowWeWork}
                className={styles.secondaryCta}
                data-testid="careers-see-how-we-work"
              >
                <span>See how we work</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            className={styles.visualCard}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
          >
            <div className={styles.constellationWrap}>
              <svg
                viewBox="0 0 460 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.visualSvg}
                role="img"
                aria-label="Illustrated career ascent: a sunrise over a city skyline with a growth path leading from week one to year three"
              >
                <defs>
                  <linearGradient id="careersSkyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#081426" />
                    <stop offset="55%" stopColor="#0E2A52" />
                    <stop offset="100%" stopColor="#155A8C" />
                  </linearGradient>
                  <linearGradient id="careersPathGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#2DD4BF" />
                  </linearGradient>
                  <radialGradient id="careersSunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                  </radialGradient>
                  <marker
                    id="careersPathArrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0L10 5L0 10z" fill="#2DD4BF" />
                  </marker>
                </defs>

                <rect width="460" height="380" fill="url(#careersSkyGradient)" />

                <g fill="#E0F2FE">
                  <circle cx="52" cy="52" r="1.6" className={styles.starTwinkle} />
                  <circle cx="120" cy="30" r="1.2" className={styles.starTwinkle} style={{ animationDelay: '-1.2s' }} />
                  <circle cx="196" cy="58" r="1.4" className={styles.starTwinkle} style={{ animationDelay: '-2.1s' }} />
                  <circle cx="300" cy="36" r="1.3" className={styles.starTwinkle} style={{ animationDelay: '-0.6s' }} />
                  <circle cx="392" cy="64" r="1.6" className={styles.starTwinkle} style={{ animationDelay: '-1.8s' }} />
                  <circle cx="428" cy="120" r="1.1" className={styles.starTwinkle} style={{ animationDelay: '-2.6s' }} />
                </g>

                <circle cx="318" cy="272" r="86" fill="url(#careersSunGlow)" className={styles.sunGlow} />
                <circle cx="318" cy="272" r="26" fill="#FDE68A" fillOpacity="0.95" />
                <circle cx="318" cy="272" r="26" fill="none" stroke="#FEF3C7" strokeOpacity="0.7" strokeWidth="1.5" />

                <g fill="#0C2140" fillOpacity="0.85">
                  <rect x="0" y="238" width="52" height="142" />
                  <rect x="58" y="206" width="44" height="174" />
                  <rect x="108" y="252" width="60" height="128" />
                  <rect x="174" y="186" width="48" height="194" />
                  <rect x="228" y="226" width="56" height="154" />
                  <rect x="290" y="198" width="42" height="182" />
                  <rect x="338" y="242" width="58" height="138" />
                  <rect x="402" y="216" width="58" height="164" />
                </g>
                <g fill="#123058" fillOpacity="0.9">
                  <rect x="18" y="222" width="16" height="158" />
                  <rect x="70" y="196" width="20" height="184" />
                  <rect x="128" y="240" width="18" height="140" />
                  <rect x="190" y="172" width="16" height="208" />
                  <rect x="246" y="212" width="20" height="168" />
                  <rect x="306" y="184" width="14" height="196" />
                  <rect x="356" y="228" width="18" height="152" />
                  <rect x="420" y="202" width="16" height="178" />
                </g>

                <g fill="#7DD3FC" fillOpacity="0.75">
                  <rect x="66" y="216" width="5" height="7" className={styles.windowLit} />
                  <rect x="80" y="240" width="5" height="7" className={styles.windowLit} style={{ animationDelay: '-0.9s' }} />
                  <rect x="198" y="192" width="5" height="7" className={styles.windowLit} style={{ animationDelay: '-1.7s' }} />
                  <rect x="314" y="206" width="5" height="7" className={styles.windowLit} style={{ animationDelay: '-0.4s' }} />
                  <rect x="366" y="252" width="5" height="7" fill="#FBBF24" className={styles.windowLit} style={{ animationDelay: '-2.3s' }} />
                  <rect x="432" y="226" width="5" height="7" className={styles.windowLit} style={{ animationDelay: '-1.4s' }} />
                  <rect x="140" y="262" width="5" height="7" fill="#FBBF24" className={styles.windowLit} style={{ animationDelay: '-2.8s' }} />
                  <rect x="252" y="234" width="5" height="7" className={styles.windowLit} style={{ animationDelay: '-1.1s' }} />
                </g>

                <path
                  d="M34 344 C 110 326, 150 296, 214 258 C 262 228, 306 196, 366 142 C 392 118, 410 102, 424 84"
                  stroke="url(#careersPathGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="8 9"
                  markerEnd="url(#careersPathArrow)"
                  className={styles.growthPath}
                />

                <g>
                  <circle cx="66" cy="334" r="5" fill="#0A1F42" stroke="#7DD3FC" strokeWidth="2" />
                  <text x="66" y="318" textAnchor="middle" fill="#BAE6FD" fontSize="10.5" fontWeight="700" fontFamily="inherit">Week 1</text>
                </g>
                <g>
                  <circle cx="158" cy="300" r="5" fill="#0A1F42" stroke="#38BDF8" strokeWidth="2" />
                  <text x="158" y="284" textAnchor="middle" fill="#BAE6FD" fontSize="10.5" fontWeight="700" fontFamily="inherit">Month 3</text>
                </g>
                <g>
                  <circle cx="272" cy="216" r="5" fill="#0A1F42" stroke="#2DD4BF" strokeWidth="2" />
                  <text x="272" y="200" textAnchor="middle" fill="#99F6E4" fontSize="10.5" fontWeight="700" fontFamily="inherit">Year 1</text>
                </g>
                <g>
                  <circle cx="392" cy="128" r="6" fill="#2DD4BF" />
                  <circle cx="392" cy="128" r="11" fill="none" stroke="#2DD4BF" strokeOpacity="0.5" strokeWidth="1.5" className={styles.milestonePulse} />
                  <text x="392" y="110" textAnchor="middle" fill="#5EEAD4" fontSize="11" fontWeight="800" fontFamily="inherit">Year 3+</text>
                </g>
              </svg>
            </div>

            <p className={styles.perkNote}>
              DemandFlow Media careers — data, demand generation, outbound, sales and
              compliance roles.
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
