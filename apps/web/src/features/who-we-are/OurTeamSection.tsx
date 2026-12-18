'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { TEAM_MEMBER_SLOTS } from './whoWeAre.data';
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
            <p className={styles.kicker}>Leaders</p>
            <h2 id="our-team-heading" className={styles.heading}>
              Leadership Driving Revenue Engineering &amp; Delivery
            </h2>
            <p className={styles.subtitle}>
              DemandFlow Media brings together signal intelligence architects, campaign
              engineers, and B2B quality assurance leaders focused on pipeline velocity.
            </p>
            <span className={styles.placeholderNotice}>
              Placeholder profiles prepared — genuine executive photos, names, titles, and
              bios will be added once approved
            </span>
          </div>

          <div className={styles.grid}>
            {TEAM_MEMBER_SLOTS.map((member, idx) => (
              <motion.article
                key={member.id}
                className={styles.profileCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <div className={styles.portraitBox}>
                  <div className={styles.avatarCircle} aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="8"
                        r="4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M5 20C5.8 16.5 8.6 14.5 12 14.5C15.4 14.5 18.2 16.5 19 20"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <span className={styles.slotBadge}>{member.slotLabel}</span>
                </div>

                <div className={styles.profileBody}>
                  <h3 className={styles.memberName}>{member.namePlaceholder}</h3>
                  <p className={styles.designation}>{member.designationPlaceholder}</p>
                  <p className={styles.bio}>{member.bioPlaceholder}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
