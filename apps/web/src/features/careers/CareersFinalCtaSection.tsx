'use client';

import { MotionConfig, motion } from 'motion/react';
import styles from './CareersFinalCtaSection.module.css';

export interface CareersFinalCtaSectionProps {
  onApplyToday: () => void;
}

export function CareersFinalCtaSection({ onApplyToday }: CareersFinalCtaSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.ctaSection}
        aria-labelledby="careers-final-cta-heading"
        data-testid="careers-final-cta-section"
      >
        <div className={styles.inner}>
          <motion.div
            className={styles.banner}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
          >
            <div className={styles.content}>
              <h2 id="careers-final-cta-heading" className={styles.heading}>
                Your Next Opportunity Starts Here
              </h2>
              <p className={styles.supporting}>
                Become part of DemandFlow Media and contribute to collaborative,
                quality-focused B2B growth teams.
              </p>
              <a
                href="#application-form"
                onClick={(event) => {
                  event.preventDefault();
                  onApplyToday();
                }}
                className={styles.ctaButton}
                data-testid="careers-apply-today-cta"
              >
                <span>Apply Today</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
