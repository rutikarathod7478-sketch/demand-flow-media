'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { CULTURE_GALLERY_SLOTS } from './careers.data';
import styles from './LifeAtDemandFlowSection.module.css';

export function LifeAtDemandFlowSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.lifeSection}
        aria-labelledby="life-at-demandflow-heading"
        data-testid="life-at-demandflow-section"
      >
        <HomeIqaSectionBackdrop variant="waveC" testId="careers-iqa-backdrop-life" />
        <div className={styles.inner}>
          <div className={styles.headerRow}>
            <div>
              <p className={styles.kicker}>Photography</p>
              <h2 id="life-at-demandflow-heading" className={styles.heading}>
                Photography &amp; Life at DemandFlow Media
              </h2>
              <p className={styles.subtitle}>
                Visual highlights from our strategy sessions, engineering reviews, peer
                workshops, and hybrid studio workspaces.
              </p>
            </div>

            <span className={styles.placeholderNotice}>
              Photography slots prepared — verified office &amp; team photographs will be
              inserted once approved
            </span>
          </div>

          <div className={styles.galleryGrid}>
            {CULTURE_GALLERY_SLOTS.map((slot, idx) => (
              <motion.article
                key={slot.id}
                className={styles.storyCard}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <div className={styles.photoPlaceholder}>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <circle cx="9" cy="10" r="1.5" fill="currentColor" />
                      <path
                        d="M5 17L10 12.5L13.5 15.5L16.5 13L19 16"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className={styles.placeholderTag}>{slot.placeholderLabel}</span>
                </div>

                <div className={styles.body}>
                  <span className={styles.category}>{slot.category}</span>
                  <h3 className={styles.title}>{slot.title}</h3>
                  <p className={styles.description}>{slot.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
