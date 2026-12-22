'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './BlogFaqSection.module.css';

interface BlogFaqItem {
  id: string;
  question: string;
  answer: string;
}

const BLOG_FAQ_ITEMS: readonly BlogFaqItem[] = [
  {
    id: 'blog-topics-scope',
    question: 'What topics does the DemandFlow Media blog focus on?',
    answer:
      'Our editorial hub publishes practical frameworks on signal-qualified demand generation, Intent-Qualified Accounts (IQAs), Buying Group Marketing, programmatic ABM, multi-pass B2B data enrichment, Product-Qualified Leads (PQLs), and Sales Accepted Lead (SAL) workflows.',
  },
  {
    id: 'blog-signal-vs-mql',
    question: 'Why do these articles emphasize buying signals over traditional MQLs?',
    answer:
      'Because form fills and single whitepaper downloads rarely indicate active purchase intent. By combining pricing-page activity, competitor comparisons, hiring surges, and tech-stack shifts with strict ICP validation, revenue teams engage accounts already evaluating a solution.',
  },
  {
    id: 'blog-applying-playbooks',
    question: 'How can B2B marketing and sales teams apply these playbooks internally?',
    answer:
      'Each article outlines concrete workflow criteria you can adopt step by step — from defining shared SAL handoff rules with sales leadership to mapping buying committee roles across 100 to 1,000 target accounts.',
  },
  {
    id: 'blog-custom-audit',
    question: 'Can we request a custom audience or signal breakdown based on an article?',
    answer:
      'Yes. If you want to see how these methods apply to your Total Addressable Market, reach out through our contact page to request a Signal Audit covering your first 50 Intent-Qualified Accounts.',
  },
  {
    id: 'blog-publishing-cadence',
    question: 'How are DemandFlow Media articles organized and kept relevant?',
    answer:
      'Recently published guides appear newest first and can be filtered across ten B2B disciplines — including Buyer Behavior, Search and Visibility, Account Strategy, Content and Trust, Outbound, Signals and Data, Pipeline Strategy, Email, Data and Compliance, and Sales Alignment.',
  },
];

export function BlogFaqSection() {
  const [openId, setOpenId] = useState<string>(BLOG_FAQ_ITEMS[0]!.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.faqSection}
        aria-labelledby="blog-faq-heading"
        data-testid="blog-faq-section"
      >
        <HomeIqaSectionBackdrop variant="waveA" testId="blog-iqa-backdrop-faq" />
        <div className={styles.inner}>
          <div className={styles.introCol}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="blog-faq-heading" className={styles.heading}>
              Questions About Our B2B Insights &amp; Playbooks
            </h2>
            <p className={styles.subtext}>
              Clarifications on how DemandFlow Media researches buying signals, structures
              educational guides, and supports custom pipeline strategy discussions.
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
            {BLOG_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`blog-faq-panel-${item.id}`}
                    id={`blog-faq-btn-${item.id}`}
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
                      id={`blog-faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`blog-faq-btn-${item.id}`}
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
