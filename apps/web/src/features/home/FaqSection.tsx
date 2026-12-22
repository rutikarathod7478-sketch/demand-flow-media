'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import { FAQ_ITEMS } from './faq-data';
import styles from './FaqSection.module.css';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]!.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.faqSection}
        aria-labelledby="faq-heading"
        data-testid="faq-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" />
        <div className={styles.inner}>
          <div className={styles.introCol}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="faq-heading" className={styles.heading}>
              Frequently Asked Questions
            </h2>
            <p className={styles.subtext}>
              Clear answers on Intent-Qualified Accounts (IQAs), Sales Accepted Leads
              (SALs), programmatic ABM, and signal-based pipeline execution.
            </p>
            <Link href="/contact-us" className={styles.contactCta}>
              <span>Ask Our Strategy Team</span>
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

          <div className={styles.accordionList}>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-btn-${item.id}`}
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
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.id}`}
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
