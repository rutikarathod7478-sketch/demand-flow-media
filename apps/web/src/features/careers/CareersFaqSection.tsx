'use client';

import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { linkifyEmails } from '@/lib/linkifyEmails';
import { CAREERS_FAQ_ITEMS } from './careers.data';
import styles from './CareersFaqSection.module.css';

export function CareersFaqSection() {
  const [openId, setOpenId] = useState<string>(CAREERS_FAQ_ITEMS[0]!.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.faqSection}
        aria-labelledby="careers-faq-heading"
        data-testid="careers-faq-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" testId="careers-iqa-backdrop-faq" />
        <div className={styles.inner}>
          <div className={styles.introCol}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="careers-faq-heading" className={styles.heading}>
              Answers to Candidate &amp; Hiring Questions
            </h2>
            <p className={styles.subtext}>
              Practical answers on remote work, the hiring process and applying when no
              role is listed.
            </p>
            <a
              href="mailto:hr@demandflowmedia.com"
              className={styles.contactCta}
              data-testid="careers-faq-apply-cta"
            >
              <span>Send us your resume</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 19V5M6 11L12 5L18 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className={styles.accordionList}>
            {CAREERS_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`careers-faq-panel-${item.id}`}
                    id={`careers-faq-btn-${item.id}`}
                    className={styles.faqTrigger}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    <span className={styles.faqQuestion}>{item.question}</span>
                    <span className={styles.faqPlus} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 5V19M5 12H19"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen ? (
                    <motion.div
                      id={`careers-faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`careers-faq-btn-${item.id}`}
                      className={styles.faqPanel}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className={styles.faqAnswer}>{linkifyEmails(item.answer)}</p>
                    </motion.div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
