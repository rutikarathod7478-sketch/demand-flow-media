'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './WhoWeAreFaqSection.module.css';

interface WhoFaqItem {
  id: string;
  question: string;
  answer: string;
}

const WHO_FAQ_ITEMS: readonly WhoFaqItem[] = [
  {
    id: 'who-different-from-vendors',
    question: 'What makes DemandFlow Media different from traditional B2B lead vendors?',
    answer:
      'Traditional vendors count whitepaper form fills or resell static aggregator lists. DemandFlow Media runs its own first-party verification infrastructure, monitors active buying signals before outreach, maps whole buying committees, and delivers only Sales Accepted Lead (SAL) ready opportunities.',
  },
  {
    id: 'who-revenue-engineering',
    question: 'What do you mean by Revenue Engineering Capabilities?',
    answer:
      'Our Revenue Engineering layer unifies continuous intent signal scoring, multi-pass direct-dial and email enrichment, programmatic ABM orchestration across 100 to 1,000 accounts, PQL product telemetry, and native API/CRM routing into Salesforce or HubSpot.',
  },
  {
    id: 'who-global-reach',
    question: 'Which markets and seniority levels does your audience data cover?',
    answer:
      'Our continuously refreshed audience network covers 80.2M+ verified business professionals and 25.1M+ enterprise target accounts across 105+ countries and 11 verticals, with 82% CXO and VP decision-making authority.',
  },
  {
    id: 'who-sal-governance',
    question: 'How do marketing and sales align on lead acceptance before launch?',
    answer:
      'We define explicit Sales Accepted Lead (SAL) criteria with your sales and revenue operations teams up front. Every delivered record includes the underlying signal source and buying-group context so there is zero ambiguity during follow-up.',
  },
  {
    id: 'who-signal-audit',
    question: 'How can we evaluate DemandFlow Media before signing a full retainer?',
    answer:
      'You can request a Signal Audit through our Contact Us page. We map active buying intent across your target accounts and identify your first 50 Intent-Qualified Accounts (IQAs) so you can validate signal quality first-hand.',
  },
];

export function WhoWeAreFaqSection() {
  const [openId, setOpenId] = useState<string>(WHO_FAQ_ITEMS[0]!.id);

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
              Questions About DemandFlow Media &amp; How We Operate
            </h2>
            <p className={styles.subtext}>
              Direct answers covering our mission, revenue engineering capabilities,
              first-party data standards, and how to begin a Signal Audit.
            </p>
            <Link href="/contact-us" className={styles.contactCta}>
              <span>Request Your Signal Audit</span>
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
            {WHO_FAQ_ITEMS.map((item) => {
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
