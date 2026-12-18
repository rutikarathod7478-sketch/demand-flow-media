'use client';

import { MotionConfig, motion } from 'motion/react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './WhoWeAreHeroSection.module.css';

export function WhoWeAreHeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.heroSection}
        aria-labelledby="who-hero-heading"
        data-testid="who-hero-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" priority testId="who-iqa-backdrop-hero" />
        <div className={styles.inner}>
          <motion.div
            className={styles.copyCol}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>Who We Are</span>

            <h1 id="who-hero-heading" className={styles.heading}>
              Driving Growth Through Smarter Demand Generation
            </h1>

            <p className={styles.intro}>
              DemandFlow Media is a B2B revenue engineering and signal-qualified demand
              company helping enterprise technology and SaaS teams reach in-market buying
              committees across 105+ countries.
            </p>

            <div className={styles.positioningBox}>
              <span className={styles.positioningLabel}>Corporate Positioning</span>
              <p className={styles.positioningText}>
                We replace isolated MQL form fills and rented contact lists with
                first-party buying signals, Intent-Qualified Accounts (IQAs), Buying Group
                Marketing, and verified Sales Accepted Lead (SAL) pipeline.
              </p>
            </div>
          </motion.div>

          <motion.div
            className={styles.visualCard}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
          >
            <svg
              viewBox="0 0 460 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.visualSvg}
              role="img"
              aria-label="Connected B2B growth network linking strategy, audiences, and qualified revenue outcomes"
            >
              <defs>
                <linearGradient
                  id="whoNetworkGrad"
                  x1="60"
                  y1="260"
                  x2="400"
                  y2="60"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#0B63CE" />
                  <stop offset="1" stopColor="#06B6D4" />
                </linearGradient>
              </defs>

              <rect
                x="14"
                y="14"
                width="432"
                height="292"
                rx="20"
                fill="#FFFFFF"
                stroke="#BFD6F0"
                strokeWidth="1.5"
              />

              <line
                x1="230"
                y1="160"
                x2="110"
                y2="86"
                stroke="#BFD6F0"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
              <line
                x1="230"
                y1="160"
                x2="352"
                y2="86"
                stroke="#0891B2"
                strokeOpacity="0.45"
                strokeWidth="2.5"
              />
              <line
                x1="230"
                y1="160"
                x2="108"
                y2="236"
                stroke="#0B63CE"
                strokeOpacity="0.35"
                strokeWidth="2.5"
              />
              <line
                x1="230"
                y1="160"
                x2="352"
                y2="236"
                stroke="#BFD6F0"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />

              <path
                d="M72 246C124 234 156 196 206 184C262 170 302 126 394 74"
                stroke="url(#whoNetworkGrad)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              <circle
                cx="230"
                cy="160"
                r="46"
                fill="#E6F9FC"
                stroke="#0891B2"
                strokeWidth="2.5"
              />
              <circle cx="230" cy="160" r="24" fill="#0B63CE" />
              <circle cx="230" cy="160" r="8" fill="#FFFFFF" />

              <rect
                x="44"
                y="48"
                width="132"
                height="48"
                rx="12"
                fill="#F4F9FF"
                stroke="#BFD6F0"
              />
              <rect
                x="62"
                y="65"
                width="76"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="62"
                y="79"
                width="52"
                height="5"
                rx="2.5"
                fill="#0B63CE"
                fillOpacity="0.45"
              />

              <rect
                x="284"
                y="48"
                width="132"
                height="48"
                rx="12"
                fill="#E6F9FC"
                stroke="#06B6D4"
              />
              <rect
                x="302"
                y="65"
                width="78"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.8"
              />
              <rect
                x="302"
                y="79"
                width="60"
                height="5"
                rx="2.5"
                fill="#0891B2"
                fillOpacity="0.55"
              />

              <rect
                x="44"
                y="218"
                width="132"
                height="48"
                rx="12"
                fill="#F4F9FF"
                stroke="#BFD6F0"
              />
              <rect
                x="62"
                y="235"
                width="70"
                height="7"
                rx="3.5"
                fill="#0A2540"
                fillOpacity="0.75"
              />
              <rect
                x="62"
                y="249"
                width="88"
                height="5"
                rx="2.5"
                fill="#0B63CE"
                fillOpacity="0.4"
              />

              <rect
                x="284"
                y="218"
                width="132"
                height="48"
                rx="12"
                fill="#FFFFFF"
                stroke="#0B63CE"
              />
              <rect x="302" y="235" width="84" height="7" rx="3.5" fill="#0B63CE" />
              <rect
                x="302"
                y="249"
                width="62"
                height="5"
                rx="2.5"
                fill="#475569"
                fillOpacity="0.45"
              />
            </svg>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
