'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { WHAT_WE_BELIEVE } from './whoWeAre.data';
import styles from './MissionAndVisionSection.module.css';

export function MissionAndVisionSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.missionVisionSection}
        aria-labelledby="mission-vision-heading"
        data-testid="mission-vision-section"
      >
        <HomeIqaSectionBackdrop variant="waveC" testId="who-iqa-backdrop-mission" />
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>What we believe</p>
            <h2 id="mission-vision-heading" className={styles.heading}>
              What we believe
            </h2>
          </div>

          <div className={styles.themesGrid}>
            {WHAT_WE_BELIEVE.map((item, idx) => (
              <motion.article
                key={item.code}
                className={styles.themeTile}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <span className={styles.pillarNumber} aria-hidden="true">
                  {item.code}
                </span>
                <h3 className={styles.themeTitle}>{item.title}</h3>
                <p className={styles.themeCopy}>{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
