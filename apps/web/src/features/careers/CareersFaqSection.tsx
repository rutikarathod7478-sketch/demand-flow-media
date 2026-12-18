'use client';

import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import styles from './CareersFaqSection.module.css';

interface CareersFaqItem {
  id: string;
  question: string;
  answer: string;
}

const CAREERS_FAQ_ITEMS: readonly CareersFaqItem[] = [
  {
    id: 'careers-hiring-stages',
    question:
      'What does the interview and selection process look like at DemandFlow Media?',
    answer:
      'Our evaluation process moves through clear stages: application and resume review, an introductory conversation on goals and role context, a practical department or technical discussion with the hiring manager, and a final alignment conversation before an offer is extended.',
  },
  {
    id: 'careers-work-model',
    question: 'Do you offer remote, hybrid, or on-site roles?',
    answer:
      'Availability varies by department and role. As shown in our Open Positions filters, engineering, demand operations, and editorial roles commonly support hybrid or remote arrangements, while certain client-facing roles may prefer on-site collaboration.',
  },
  {
    id: 'careers-signal-domain',
    question:
      'Do I need prior Intent-Qualified Account or ABM experience before applying?',
    answer:
      'Prior exposure to B2B demand generation, RevOps, SaaS engineering, or data verification helps, though strong fundamentals and curiosity matter most. Every team member completes structured onboarding around our IQA, Buying Group Marketing, and SAL delivery workflows.',
  },
  {
    id: 'careers-apply-flow',
    question: 'How do I submit my resume for an open position on this page?',
    answer:
      'Filter the Open Positions list above and click Apply Now on the role that fits your experience. An inline application drawer opens directly with that position pre-selected so you can upload a .pdf, .doc, or .docx resume and submit safely.',
  },
  {
    id: 'careers-growth-paths',
    question: 'How does career progression work once you join the team?',
    answer:
      'Growth is anchored in our six Pillars of Growth: domain mastery, technical and data rigor, cross-functional pod collaboration, ownership, and measurable client outcomes rather than rigid tenure waiting periods.',
  },
];

export interface CareersFaqSectionProps {
  onApplyClick: () => void;
}

export function CareersFaqSection({ onApplyClick }: CareersFaqSectionProps) {
  const [openId, setOpenId] = useState<string>(CAREERS_FAQ_ITEMS[0]!.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.faqSection}
        aria-labelledby="careers-faq-heading"
        data-testid="careers-faq-section"
      >
        <HomeIqaSectionBackdrop variant="waveB" testId="careers-iqa-backdrop-faq" />
        <div className={styles.inner}>
          <div className={styles.introCol}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="careers-faq-heading" className={styles.heading}>
              Answers to Candidate &amp; Hiring Questions
            </h2>
            <p className={styles.subtext}>
              Practical details on our recruitment stages, work arrangements, resume
              submissions, and career growth tracks at DemandFlow Media.
            </p>
            <button
              type="button"
              onClick={onApplyClick}
              className={styles.contactCta}
              data-testid="careers-faq-apply-cta"
            >
              <span>Browse Open Positions</span>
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
            </button>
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
