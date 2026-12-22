'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { WHAT_WE_DO_AREAS } from './whoWeAre.data';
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
            <p className={styles.kicker}>What we do</p>
            <h2 id="revenue-engineering-heading" className={styles.heading}>
              What we do
            </h2>
            <p className={styles.subtitle}>
              We organize our work in three groups, so you can start where your gap is
              biggest.
            </p>
          </div>

          <div className={styles.grid}>
            {WHAT_WE_DO_AREAS.map((item, idx) => (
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
