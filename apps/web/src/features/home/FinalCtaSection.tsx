'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './FinalCtaSection.module.css';

export function FinalCtaSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.finalCtaSection}
        aria-labelledby="final-cta-heading"
        data-testid="final-cta-section"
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
              <h2 id="final-cta-heading" className={styles.heading}>
                <span className={styles.headingLine}>
                  Your Next Pipeline Is Not in a Form Fill.{' '}
                </span>
                <span className={styles.headingHighlight}>It Is in a Signal.</span>
              </h2>
              <p className={styles.supporting}>
                Let DemandFlow Media map the intent signals across your target accounts,
                identify your first 50 IQAs, and show you what signal-qualified pipeline
                looks like before you commit to a retainer.
              </p>
              <p className={styles.supporting}>
                No MQLs. No generic lists. Verified, signal-backed accounts routed to your
                CRM.
              </p>
            </div>

            <div className={styles.ctaCol}>
              <Link href="/contact-us" className={styles.signalAuditBtn}>
                <span className={styles.btnCurtainClip} aria-hidden="true">
                  <span className={styles.btnCurtain} />
                </span>
                <span className={styles.btnMainLabel}>Request Your Signal Audit</span>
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
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
