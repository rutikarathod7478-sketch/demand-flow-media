'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './CareersHeroSection.module.css';

export interface CareersHeroSectionProps {
  onExploreOpportunities: () => void;
}

export function CareersHeroSection({ onExploreOpportunities }: CareersHeroSectionProps) {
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
              Build Your Future With DemandFlow Media
            </h1>

            <p className={styles.supporting}>
              Join a signal-driven B2B demand generation team engineering first-party
              intent infrastructure, buying group marketing programs, and verified revenue
              workflows where meaningful ownership fuels long-term career growth.
            </p>

            <a
              href="#open-positions"
              onClick={(event) => {
                event.preventDefault();
                onExploreOpportunities();
              }}
              className={styles.ctaButton}
              data-testid="careers-explore-cta"
            >
              <span>Explore Opportunities</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 5V19M6 13L12 19L18 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>

          <motion.div
            className={styles.visualCard}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
          >
            <svg
              viewBox="0 0 440 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.visualSvg}
              role="img"
              aria-label="Collaborative multidisciplinary teams growing together at DemandFlow Media"
            >
              <rect
                x="14"
                y="14"
                width="412"
                height="272"
                rx="20"
                fill="#FFFFFF"
                stroke="#BFD6F0"
                strokeWidth="1.5"
              />
              <circle
                cx="220"
                cy="146"
                r="78"
                stroke="#E2ECF7"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle
                cx="220"
                cy="146"
                r="46"
                fill="#E6F9FC"
                stroke="#0891B2"
                strokeWidth="2"
              />
              <circle cx="220" cy="146" r="20" fill="#0B63CE" />

              <rect
                x="44"
                y="48"
                width="120"
                height="54"
                rx="12"
                fill="#F4F9FF"
                stroke="#BFD6F0"
              />
              <circle cx="68" cy="75" r="11" fill="#0B63CE" fillOpacity="0.18" />
              <circle cx="68" cy="72" r="4" fill="#0B63CE" />
              <rect
                x="88"
                y="66"
                width="60"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="88"
                y="80"
                width="44"
                height="5"
                rx="2.5"
                fill="#0891B2"
                fillOpacity="0.5"
              />

              <rect
                x="276"
                y="48"
                width="120"
                height="54"
                rx="12"
                fill="#E6F9FC"
                stroke="#06B6D4"
              />
              <circle cx="300" cy="75" r="11" fill="#0891B2" fillOpacity="0.2" />
              <circle cx="300" cy="72" r="4" fill="#0891B2" />
              <rect
                x="320"
                y="66"
                width="58"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="320"
                y="80"
                width="48"
                height="5"
                rx="2.5"
                fill="#0B63CE"
                fillOpacity="0.45"
              />

              <rect
                x="44"
                y="196"
                width="120"
                height="54"
                rx="12"
                fill="#FFFFFF"
                stroke="#0B63CE"
              />
              <circle cx="68" cy="223" r="11" fill="#0B63CE" fillOpacity="0.18" />
              <circle cx="68" cy="220" r="4" fill="#0B63CE" />
              <rect
                x="88"
                y="214"
                width="62"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="88"
                y="228"
                width="42"
                height="5"
                rx="2.5"
                fill="#475569"
                fillOpacity="0.45"
              />

              <rect
                x="276"
                y="196"
                width="120"
                height="54"
                rx="12"
                fill="#F4F9FF"
                stroke="#BFD6F0"
              />
              <circle cx="300" cy="223" r="11" fill="#06B6D4" fillOpacity="0.22" />
              <circle cx="300" cy="220" r="4" fill="#0891B2" />
              <rect
                x="320"
                y="214"
                width="60"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="320"
                y="228"
                width="44"
                height="5"
                rx="2.5"
                fill="#0B63CE"
                fillOpacity="0.45"
              />
            </svg>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
