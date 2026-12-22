'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { CLIENT_TESTIMONIALS } from './whoWeAre.data';
import styles from './OurTeamSection.module.css';

export function OurTeamSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.teamSection}
        aria-labelledby="our-team-heading"
        data-testid="our-team-section"
      >
        <HomeIqaSectionBackdrop variant="waveC" flipX testId="who-iqa-backdrop-team" />
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className={styles.kicker}>What clients say</p>
            <h2 id="our-team-heading" className={styles.heading}>
              What clients say
            </h2>
          </div>

          <div className={styles.grid}>
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <motion.figure
                key={item.id}
                className={styles.profileCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <div className={styles.profileBody}>
                  <blockquote className={styles.bio}>&ldquo;{item.quote}&rdquo;</blockquote>
                  <figcaption className={styles.designation}>
                    {item.attribution}
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className={styles.notesRow}>
            <motion.div
              className={styles.noteCard}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className={styles.noteTitle}>Responsible with data</h3>
              <p className={styles.noteCopy}>
                Business contact data is only useful if it is accurate and used fairly. We
                record the source and check date for each record, follow the consent and
                suppression rules for each market we work in, and honor opt-out requests.
                Questions about how we handle data go to{' '}
                <a href="mailto:privacy@demandflowmedia.com">privacy@demandflowmedia.com</a>,
                and our Data Protection Officer can be reached at{' '}
                <a href="mailto:dpo@demandflowmedia.com">dpo@demandflowmedia.com</a>.
              </p>
            </motion.div>

            <motion.div
              className={styles.noteCard}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.3, delay: 0.06 }}
            >
              <h3 className={styles.noteTitle}>Join us</h3>
              <p className={styles.noteCopy}>
                We are always interested in people who like clear numbers and plain talk.
                See current roles on the{' '}
                <Link href="/careers">Careers</Link> page or write to{' '}
                <a href="mailto:hr@demandflowmedia.com">hr@demandflowmedia.com</a>.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
