'use client';

import { MotionConfig } from 'motion/react';
import {
  CardTransformed,
  CardsContainer,
  ContainerScroll,
} from '@/components/ui/animated-cards-stack';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './TestimonialsSection.module.css';

interface DummyTestimonial {
  id: string;
  initials: string;
  rating: number;
  description: string;
  authorName: string;
  profession: string;
}

/**
 * Dummy editorial client testimonials for initial homepage layout review.
 * Replace entries with verified customer reviews once approved.
 */
const DUMMY_TESTIMONIALS: readonly DummyTestimonial[] = [
  {
    id: 'testimonial-01',
    initials: 'OS',
    rating: 5,
    description:
      'DemandFlow Media engaged our buying groups the moment they entered an active research cycle, not weeks later when a form fill arrived. Pipeline velocity improved measurably.',
    authorName: 'Oracle Solutions Partner',
    profession: 'Enterprise Technology Partner',
  },
  {
    id: 'testimonial-02',
    initials: 'MS',
    rating: 5,
    description:
      'We got a predictable flow of signal-qualified opportunities with 99.8% data accuracy. The difference from our previous MQL-based vendor was night and day.',
    authorName: 'Microsoft Solutions Partner',
    profession: 'Enterprise Cloud Partner',
  },
  {
    id: 'testimonial-03',
    initials: 'AG',
    rating: 5,
    description:
      'Their buying group mapping plus programmatic ABM helped us reach every stakeholder in the account, not just the one who downloaded a whitepaper.',
    authorName: 'Avaya Global Systems',
    profession: 'Global Enterprise Systems',
  },
  {
    id: 'testimonial-04',
    initials: 'MT',
    rating: 5,
    description:
      'Our reps stopped chasing form fills. Every IQA came with the signal attached, so each first call had a reason behind it.',
    authorName: 'Mitel',
    profession: 'Enterprise Communications',
  },
  {
    id: 'testimonial-05',
    initials: 'RC',
    rating: 5,
    description:
      'Programmatic ABM across our target list put us in front of the whole committee, not one contact, and we did it without adding SDR headcount.',
    authorName: 'RingCentral',
    profession: 'Cloud Communications Platform',
  },
  {
    id: 'testimonial-06',
    initials: 'VN',
    rating: 5,
    description:
      'We agreed on SAL criteria up front, and the sales and marketing arguments about lead quality stopped. We track pipeline velocity now, not lead counts.',
    authorName: 'Vonage',
    profession: 'Global Cloud Communications',
  },
];

export function TestimonialsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.testimonialsSection}
        aria-labelledby="testimonials-heading"
        data-testid="testimonials-section"
      >
        <div className={styles.stickyBackdropTrack} aria-hidden="true">
          <div className={styles.stickyBackdropViewport}>
            <HomeIqaSectionBackdrop variant="waveA" />
          </div>
        </div>
        <div className={styles.headerBlock}>
          <h2 id="testimonials-heading" className={styles.heading}>
            Revenue Leaders Who Moved Beyond MQLs.
          </h2>
          <p className={styles.subtext}>
            Testimonials from enterprise revenue teams scaling signal-qualified pipeline
            and buying group coverage.
          </p>
        </div>

        <ContainerScroll className={styles.scrollTrack}>
          <div className={styles.stickyStage}>
            <CardsContainer className={styles.cardsDeck} data-testid="testimonials-list">
              {DUMMY_TESTIMONIALS.map((testimonial, index) => (
                <CardTransformed
                  key={testimonial.id}
                  arrayLength={DUMMY_TESTIMONIALS.length}
                  variant="glass"
                  index={index + 2}
                  data-testid={`testimonial-card-0${index + 1}`}
                  aria-labelledby={`card-${testimonial.id}-title`}
                  aria-describedby={`card-${testimonial.id}-content`}
                >
                  <div className={styles.cardBodyWrap}>
                    <span className={styles.quoteMark} aria-hidden="true">
                      &ldquo;
                    </span>
                    <div
                      id={`card-${testimonial.id}-content`}
                      className={styles.quoteWrap}
                    >
                      <blockquote className={styles.quoteBlock}>
                        {testimonial.description}
                      </blockquote>
                    </div>
                  </div>

                  <div className={styles.authorRow}>
                    <span className={styles.avatarCircle} aria-hidden="true">
                      {testimonial.initials}
                    </span>
                    <div>
                      <span
                        id={`card-${testimonial.id}-title`}
                        className={styles.authorName}
                      >
                        {testimonial.authorName}
                      </span>
                      <span className={styles.authorProfession}>
                        {testimonial.profession}
                      </span>
                    </div>
                  </div>
                </CardTransformed>
              ))}
            </CardsContainer>
          </div>
        </ContainerScroll>

        <div className={styles.reducedFallback} aria-hidden="true">
          {DUMMY_TESTIMONIALS.map((testimonial) => (
            <div key={`${testimonial.id}-reduced`} className={styles.reducedCard}>
              <div className={styles.cardBodyWrap}>
                <span className={styles.quoteMark} aria-hidden="true">
                  &ldquo;
                </span>
                <div className={styles.quoteWrap}>
                  <blockquote className={styles.quoteBlock}>
                    {testimonial.description}
                  </blockquote>
                </div>
              </div>
              <div className={styles.authorRow}>
                <span className={styles.avatarCircle}>{testimonial.initials}</span>
                <div>
                  <span className={styles.authorName}>{testimonial.authorName}</span>
                  <span className={styles.authorProfession}>
                    {testimonial.profession}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
