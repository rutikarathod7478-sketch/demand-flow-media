'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './FaqSection.module.css';

interface FaqItemData {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItemData[] = [
  {
    id: 'iqa-vs-mql',
    question: 'What is an IQA, and how is it different from an MQL?',
    answer:
      'An Intent-Qualified Account is identified by active research signals, such as pricing page visits, competitor comparisons, and hiring patterns, before a form fill. An MQL is usually triggered by a content download or webinar. IQAs are further along in the buying journey, even though they have not raised their hand yet.',
  },
  {
    id: 'bant-framework',
    question: 'Do you still use BANT?',
    answer:
      'We use BANT as one input, not the whole answer. For modern buying groups, we layer signal context on top of qualification frameworks: why is this account in-market now? Some teams call this signal-qualified or context-qualified. The label matters less than the discipline of asking whether this signal points to a problem we solve.',
  },
  {
    id: 'sal-importance',
    question: 'What is a SAL, and why does it matter?',
    answer:
      'A Sales Accepted Lead is the handoff point where sales reviews a lead from marketing and explicitly accepts it for follow-up. It creates accountability on both sides. Marketing knows whether leads are actually accepted. Sales knows what qualified means.',
  },
  {
    id: 'programmatic-abm',
    question: 'What is Programmatic ABM, and how is it different from regular ABM?',
    answer:
      'Regular ABM often means one-to-one manual outreach to a short list. Programmatic ABM uses data and automation to deliver role-specific ads and messages to every stakeholder inside 100 to 1,000 target accounts, across display, LinkedIn, retargeting, and native channels. You get ABM precision at scale, without adding SDR headcount.',
  },
  {
    id: 'smb-fit',
    question: 'We are an SMB. Is this overkill?',
    answer:
      'No. Signal-based targeting matters more for SMB teams with limited sales capacity, because you cannot afford to chase accounts that are not in-market. IQA and PQL frameworks help your reps focus on the accounts most likely to convert this quarter.',
  },
];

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
