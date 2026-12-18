'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { REVENUE_ENGINEERING_CAPABILITIES } from './whoWeAre.data';
import styles from './RevenueEngineeringSection.module.css';

export function RevenueEngineeringSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.capabilitiesSection}
        aria-labelledby="revenue-engineering-heading"
        data-testid="revenue-engineering-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" flipX testId="who-iqa-backdrop-rev" />
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className={styles.kicker}>Our Revenue Engineering Capabilities</p>
            <h2 id="revenue-engineering-heading" className={styles.heading}>
              First-Party Data &amp; Signal Infrastructure Built for Enterprise Scale
            </h2>
            <p className={styles.subtitle}>
              Behind every campaign is our technical delivery layer — combining intent
              scoring, multi-pass contact verification, programmatic ABM activation, and
              zero-drop CRM routing.
            </p>
          </div>

          <div className={styles.grid}>
            {REVENUE_ENGINEERING_CAPABILITIES.map((item, idx) => (
              <motion.article
                key={item.code}
                className={styles.card}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.badge}>{item.badge}</span>
                  <span className={styles.code}>{item.code}</span>
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
