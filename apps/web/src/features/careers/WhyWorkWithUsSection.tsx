'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { WHY_WORK_WITH_US_ITEMS } from './careers.data';
import styles from './WhyWorkWithUsSection.module.css';

export function WhyWorkWithUsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.whySection}
        aria-labelledby="why-work-heading"
        data-testid="why-work-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" flipX testId="careers-iqa-backdrop-why" />
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className={styles.kicker}>Why work with us</p>
            <h2 id="why-work-heading" className={styles.heading}>
              Why work with us
            </h2>
            <p className={styles.subtitle}>
              A focused team that likes clear numbers, plain talk and work a sales team
              can use the same day.
            </p>
          </div>

          <div className={styles.grid}>
            {WHY_WORK_WITH_US_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                className={styles.card}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <span className={styles.badge}>{item.badge}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </motion.article>
            ))}
          </div>

          <p className={styles.editorNote}>
            Editor note: add benefits, locations and the remote work policy once HR
            confirms them.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
