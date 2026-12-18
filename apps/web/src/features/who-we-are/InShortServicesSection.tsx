'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { IN_SHORT_SERVICES } from './whoWeAre.data';
import styles from './InShortServicesSection.module.css';

export function InShortServicesSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.servicesSection}
        aria-labelledby="in-short-services-heading"
        data-testid="in-short-services-section"
      >
        <HomeIqaSectionBackdrop variant="waveB" testId="who-iqa-backdrop-services" />
        <div className={styles.inner}>
          <div className={styles.headerRow}>
            <div className={styles.headerText}>
              <p className={styles.kicker}>In Short Services</p>
              <h2 id="in-short-services-heading" className={styles.heading}>
                Six Ways We Build Signal-Qualified Pipeline
              </h2>
              <p className={styles.subtitle}>
                Every core DemandFlow Media program operates on one unified buying-signal
                and verified buying-group foundation.
              </p>
            </div>

            <Link href="/services" className={styles.exploreLink}>
              <span>Explore All Services</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className={styles.grid}>
            {IN_SHORT_SERVICES.map((service, idx) => (
              <motion.article
                key={service.code}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <span className={styles.serviceCode}>{service.code}</span>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceSummary}>{service.summary}</p>
                <Link href={`/services#${service.anchor}`} className={styles.serviceLink}>
                  Learn more &rarr;
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
