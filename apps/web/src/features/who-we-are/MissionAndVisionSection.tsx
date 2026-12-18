'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './MissionAndVisionSection.module.css';

const MISSION_PILLARS = [
  {
    code: '01',
    title: 'Replace Form-Fill Guesswork With Signals',
    copy: 'Identify Intent-Qualified Accounts actively researching pricing, competitors, and new initiatives before they ever complete a form.',
  },
  {
    code: '02',
    title: 'Engage Every Role in the Buying Committee',
    copy: 'Connect with economic buyers, technical evaluators, champions, and blockers across 100 to 1,000 target accounts.',
  },
  {
    code: '03',
    title: 'Enforce First-Party Data Verification',
    copy: 'Run multi-pass direct-dial and email checks on our own infrastructure so sales teams work only with accurate contacts.',
  },
] as const;

const VISION_DIRECTIONS = [
  {
    tag: 'Signal Context',
    title: 'Intent Tied to Real Problems',
    copy: 'Layer funding, hiring, and tech-stack triggers with ICP fit so every conversation begins with clear buyer context.',
  },
  {
    tag: 'Programmatic Scale',
    title: 'ABM Without Added SDR Headcount',
    copy: 'Deliver role-tailored messaging across display, LinkedIn, retargeting, and native channels automatically.',
  },
  {
    tag: 'Pipeline Velocity',
    title: 'Metrics Revenue Teams Value',
    copy: 'Measure signal-to-meeting conversion, SAL acceptance rate, and deal velocity instead of opens or MQL counts.',
  },
  {
    tag: 'Native CRM',
    title: 'Zero-Drop Revenue Handoffs',
    copy: 'Agree on SAL criteria up front and route every qualified opportunity directly into Salesforce, HubSpot, or API endpoints.',
  },
] as const;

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
            <p className={styles.kicker}>Our Mission and Our Vision</p>
            <h2 id="mission-vision-heading" className={styles.heading}>
              Why We Exist and Where B2B Revenue Delivery Is Heading
            </h2>
          </div>

          <div className={styles.splitGrid}>
            <motion.article
              className={styles.missionPanel}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35 }}
            >
              <span className={styles.panelBadge}>Our Mission</span>
              <h3 className={styles.panelHeading}>
                Deliver Signal-Qualified Pipeline, Not Volume Leads
              </h3>
              <p className={styles.panelLead}>
                We help B2B organizations turn live market signals and multi-pass verified
                buying-group intelligence into qualified pipeline that sales teams
                explicitly accept and convert.
              </p>

              <div className={styles.pillarsList}>
                {MISSION_PILLARS.map((pillar) => (
                  <div key={pillar.code} className={styles.pillarRow}>
                    <span className={styles.pillarNumber} aria-hidden="true">
                      {pillar.code}
                    </span>
                    <div>
                      <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                      <p className={styles.pillarCopy}>{pillar.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              className={styles.visionPanel}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: 0.06 }}
            >
              <span className={styles.panelBadgeCyan}>Our Vision</span>
              <h3 className={styles.panelHeading}>
                Making Buying-Group Precision the Default B2B Standard
              </h3>
              <p className={styles.panelLead}>
                Our long-term focus is eliminating the black hole between marketing and
                sales through shared SAL definitions, first-party data infrastructure, and
                predictable pipeline velocity.
              </p>

              <div className={styles.themesGrid}>
                {VISION_DIRECTIONS.map((item) => (
                  <div key={item.tag} className={styles.themeTile}>
                    <span className={styles.themeLabel}>{item.tag}</span>
                    <h4 className={styles.themeTitle}>{item.title}</h4>
                    <p className={styles.themeCopy}>{item.copy}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
