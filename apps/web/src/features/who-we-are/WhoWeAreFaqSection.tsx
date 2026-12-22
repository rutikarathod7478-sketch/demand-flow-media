'use client';

import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { WHO_WE_ARE_FAQ_ITEMS } from './whoWeAre.data';
import styles from './WhoWeAreFaqSection.module.css';

export function WhoWeAreFaqSection() {
  const [openId, setOpenId] = useState<string>(WHO_WE_ARE_FAQ_ITEMS[0]!.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.faqSection}
        aria-labelledby="who-faq-heading"
        data-testid="who-faq-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" testId="who-iqa-backdrop-faq" />
        <div className={styles.inner}>
          <div className={styles.introCol}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="who-faq-heading" className={styles.heading}>
              Frequently asked questions
            </h2>
            <p className={styles.subtext}>
              Tell us who you sell to and what has not worked so far. Write to{' '}
              <a href="mailto:sales@demandflowmedia.com">sales@demandflowmedia.com</a> or
              use the form on the Contact Us page.
            </p>
            <a
              href="mailto:sales@demandflowmedia.com"
              className={styles.contactCta}
            >
              <span>Talk to Our Sales Team</span>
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
            </a>
          </div>

          <div className={styles.accordionList}>
            {WHO_WE_ARE_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`who-faq-panel-${item.id}`}
                    id={`who-faq-btn-${item.id}`}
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
                      id={`who-faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`who-faq-btn-${item.id}`}
                      className={styles.faqPanel}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className={styles.faqAnswer}>{item.answer}</p>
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
