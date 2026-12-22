'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { BY_THE_NUMBERS_STATS } from './whoWeAre.data';
import styles from './OurStorySection.module.css';

export function OurStorySection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.storySection}
        aria-labelledby="about-demandflow-heading"
        data-testid="about-demandflow-section"
      >
        <HomeIqaSectionBackdrop variant="waveB" flipX testId="who-iqa-backdrop-story" />
        <div className={styles.inner}>
          <motion.div
            className={styles.editorialCol}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.35 }}
          >
            <p className={styles.kicker}>Our story</p>
            <h2 id="about-demandflow-heading" className={styles.heading}>
              Our story
            </h2>
            <p className={styles.paragraph}>
              We started in 2020 with a simple observation. Buyers research on their own,
              as a group, long before they fill out a form. Programs built around form
              fills were measuring the last step of a journey that had mostly happened
              already, and sales teams were left chasing contacts who were not ready or
              were not the decision-maker.
            </p>
            <p className={styles.paragraph}>
              So we built the work around the buyer. We watch for buying signals, map the
              people involved, verify how to reach them and agree with sales what a good
              opportunity looks like. Since then we have served enterprise clients and SMB
              teams across the US, Canada, EMEA and APAC.
            </p>
          </motion.div>

          <div className={styles.timelineCol} aria-label="DemandFlow Media by the numbers">
            <p className={styles.kicker}>By the numbers</p>
            {BY_THE_NUMBERS_STATS.map((item, idx) => (
              <motion.article
                key={item.id}
                className={styles.milestoneItem}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <span className={styles.milestoneDot} aria-hidden="true" />
                <h3 className={styles.milestoneTitle}>{item.value}</h3>
                <p className={styles.milestoneCopy}>{item.label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
