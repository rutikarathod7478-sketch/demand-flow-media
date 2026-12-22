'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './CareersFinalCtaSection.module.css';

export function CareersFinalCtaSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.finalCtaSection}
        aria-labelledby="careers-final-cta-heading"
        data-testid="careers-final-cta-section"
      >
        <HomeIqaSectionBackdrop variant="waveC" flipX />
        <div className={styles.inner}>
          <motion.div
            className={styles.editorialRow}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
          >
            <div className={styles.headlineCol}>
              <h2 id="careers-final-cta-heading" className={styles.heading}>
                <span className={styles.headingLine}>Apply now. </span>
                <span className={styles.headingHighlight}>Join the team.</span>
              </h2>
              <p className={styles.supporting}>
                Write to{' '}
                <a
                  href="mailto:hr@demandflowmedia.com"
                  style={{
                    color: 'var(--df-brand-blue)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  hr@demandflowmedia.com
                </a>{' '}
                with
                your resume, the role you have in mind and a few lines on why it fits.
              </p>
            </div>

            <div className={styles.ctaCol}>
              <a
                href="mailto:hr@demandflowmedia.com"
                className={styles.signalAuditBtn}
                data-testid="careers-apply-today-cta"
              >
                <span className={styles.btnCurtainClip} aria-hidden="true">
                  <span className={styles.btnCurtain} />
                </span>
                <span className={styles.btnMainLabel}>Send your resume</span>
                <span className={styles.btnDivider} aria-hidden="true" />
                <span className={styles.btnArrowBox} aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={styles.ctaArrow}
                  >
                    <path
                      d="M7 17L17 7M9 7H17V15"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
