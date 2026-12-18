'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { COMPANY_FOUNDATION_ITEMS } from './whoWeAre.data';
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
            <p className={styles.kicker}>About DemandFlow Media</p>
            <h2 id="about-demandflow-heading" className={styles.heading}>
              Signal-Qualified Pipeline Engineered From First-Party Data
            </h2>
            <p className={styles.paragraph}>
              Most demand generation programs count whitepaper downloads and hand unvetted
              contacts to sales. By the time a buyer fills out a form, internal evaluation
              is often half decided.
            </p>
            <p className={styles.paragraph}>
              DemandFlow Media tracks live account buying signals — pricing comparisons,
              competitor research, tech-stack shifts, and hiring surges — validates the
              full buying committee through first-party verification, and routes qualified
              pipeline straight into your CRM.
            </p>
            <span className={styles.placeholderNotice}>
              Core architectural pillars shown — verified founding year &amp; corporate
              milestones will be added when approved
            </span>
          </motion.div>

          <div
            className={styles.timelineCol}
            aria-label="DemandFlow Media operating foundations"
          >
            {COMPANY_FOUNDATION_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                className={styles.milestoneItem}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <span className={styles.milestoneDot} aria-hidden="true" />
                <div className={styles.milestoneTop}>
                  <span className={styles.phaseLabel}>{item.phaseLabel}</span>
                  <span className={styles.periodTag}>{item.periodTag}</span>
                </div>
                <h3 className={styles.milestoneTitle}>{item.title}</h3>
                <p className={styles.milestoneCopy}>{item.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
