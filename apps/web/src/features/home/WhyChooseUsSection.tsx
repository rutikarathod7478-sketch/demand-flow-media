'use client';

import { StepStack, type Step } from '@/components/ui/step-stack';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './WhyChooseUsSection.module.css';

const PILLARS = [
  {
    id: 'first-party-data',
    title: 'First-party data, not rented lists.',
    description:
      'We run our own data infrastructure. Every record passes multi-pass verification before it reaches your CRM. No resold aggregator data.',
  },
  {
    id: 'signal-context',
    title: 'Signal context, not signal noise.',
    description:
      'A funding event alone does not mean someone wants to buy. We layer signals, tie them to ICP fit, and connect them to a problem you actually solve.',
  },
  {
    id: 'buying-group-coverage',
    title: 'Buying group coverage, not single-contact targeting.',
    description:
      'Deals involve six to ten stakeholders. We map and engage the committee, not just the one person who downloaded a whitepaper.',
  },
  {
    id: 'programmatic-abm',
    title: 'Programmatic ABM at scale, not manual grind.',
    description:
      'We activate buying groups across programmatic channels, so your message reaches every stakeholder without adding SDR headcount.',
  },
  {
    id: 'pipeline-velocity',
    title: 'Pipeline velocity, not vanity metrics.',
    description:
      'We report on signal-to-meeting conversion rate, SAL acceptance rate, and pipeline velocity. Not opens, clicks, or MQL counts.',
  },
  {
    id: 'native-crm',
    title: 'Native CRM delivery.',
    description:
      'Every verified opportunity routes into Salesforce, HubSpot, or your API endpoint. Full transparency, zero manual handoff.',
  },
] as const;

const STEPS: Step[] = PILLARS.map((pillar, i) => ({
  label: `Step ${i + 1} of ${PILLARS.length}: ${pillar.title}. ${pillar.description}`,
  content: (
    <div className={styles.cardFace}>
      <div className={styles.cardInner}>
        <span className={styles.cardNumber}>{String(i + 1).padStart(2, '0')}</span>
        <span className={styles.cardTitle}>{pillar.title}</span>
        <span className={styles.cardDesc}>{pillar.description}</span>
        <span className={styles.progressTrack} aria-hidden="true">
          {PILLARS.map((item, j) => (
            <span
              key={item.id}
              className={styles.progressSegment}
              style={{
                background:
                  j <= i
                    ? 'var(--step-accent, #0b63ce)'
                    : 'var(--step-track, rgba(11, 99, 206, 0.14))',
              }}
            />
          ))}
        </span>
      </div>
    </div>
  ),
}));

export function WhyChooseUsSection() {
  return (
    <StepStack
      steps={STEPS}
      marquee="Why Choose Us"
      length={5.2}
      aspect={1.12}
      radius={24}
      tint="#0b63ce"
      tintInk="#ffffff"
      curl={110}
      bounce={0.5}
      className={styles.whySection}
      marqueeClassName={styles.marqueeText}
      ariaLabelledBy="why-heading"
      testId="why-choose-us-section"
    >
      <HomeIqaSectionBackdrop variant="waveB" flipX />
      <div className={styles.topHeader}>
        <p className={styles.kicker}>Why DemandFlow Media</p>
        <h2 id="why-heading" className={styles.heading}>
          We Do Not Sell Leads. We Deliver Signal-Qualified Pipeline.
        </h2>
      </div>
    </StepStack>
  );
}
