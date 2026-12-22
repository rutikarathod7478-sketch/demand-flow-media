'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { EQUAL_OPPORTUNITY_COPY, WHAT_WE_LOOK_FOR } from './careers.data';
import styles from './WhatWeLookForSection.module.css';

export function WhatWeLookForSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.lifeSection}
        aria-labelledby="what-we-look-for-heading"
        data-testid="what-we-look-for-section"
      >
        <HomeIqaSectionBackdrop variant="waveC" testId="careers-iqa-backdrop-look" />
        <div className={styles.inner}>
          <div className={styles.headerRow}>
            <div>
              <p className={styles.kicker}>What we look for</p>
              <h2 id="what-we-look-for-heading" className={styles.heading}>
                What we look for
              </h2>
            </div>
          </div>

          <div className={styles.galleryGrid}>
            {WHAT_WE_LOOK_FOR.map((item, idx) => (
              <motion.article
                key={item.id}
                className={styles.storyCard}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <div className={styles.body}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.description}>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            className={styles.eoCard}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className={styles.eoTitle}>
              Equal opportunity and applicant privacy
            </h3>
            <p className={styles.eoCopy}>
              {EQUAL_OPPORTUNITY_COPY} Questions go to{' '}
              <a href="mailto:privacy@demandflowmedia.com">
                privacy@demandflowmedia.com
              </a>
              . Read our <Link href="/privacy-policy">Privacy Policy</Link> for how
              applicant details are handled.
            </p>
            <p className={styles.eoNote}>
              Editor note: have counsel confirm the equal opportunity wording for each
              country we hire in.
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
