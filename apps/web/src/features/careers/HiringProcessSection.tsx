'use client';

import { MotionConfig, motion } from 'motion/react';
import { HIRING_PROCESS_STAGES } from './careers.data';
import styles from './HiringProcessSection.module.css';

export function HiringProcessSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.processSection}
        aria-labelledby="hiring-process-heading"
        data-testid="hiring-process-section"
      >
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className={styles.kicker}>Hiring Process</p>
            <h2 id="hiring-process-heading" className={styles.heading}>
              A Transparent Six-Step Candidate Journey
            </h2>
            <p className={styles.subtitle}>
              We keep evaluation structured, respectful of candidate time, and focused on
              mutual fit across every stage.
            </p>
          </div>

          <ol className={styles.timelineGrid}>
            {HIRING_PROCESS_STAGES.map((stage, idx) => (
              <motion.li
                key={stage.step}
                className={styles.stageCard}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <div className={styles.stepRow}>
                  <span className={styles.stepBadge}>{stage.step}</span>
                  <span className={styles.stepLine} aria-hidden="true" />
                </div>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageSummary}>{stage.summary}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
