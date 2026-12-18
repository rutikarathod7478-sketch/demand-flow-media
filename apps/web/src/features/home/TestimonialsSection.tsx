'use client';

<<<<<<< HEAD
import * as React from 'react';
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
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

<<<<<<< HEAD
function GlossyQuoteMark({ direction }: { direction: 'open' | 'close' }) {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `quote-grad-${direction}-${uid}`;
  const highlightId = `quote-hi-${direction}-${uid}`;

  return (
    <svg
      className={direction === 'open' ? styles.quoteMarkOpen : styles.quoteMarkClose}
      viewBox="0 0 64 52"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="4"
          x2="54"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="35%" stopColor="#0ea5e9" />
          <stop offset="72%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient
          id={highlightId}
          x1="12"
          y1="4"
          x2="40"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={direction === 'close' ? 'translate(64, 52) rotate(180)' : undefined}>
        <path
          d="M27.4 10.6C24.2 13.8 21.8 18.2 21.4 23.2C25.9 24.1 29.2 27.9 29.2 32.8C29.2 38.4 24.7 42.8 19.1 42.8C13 42.8 8.4 37.8 8.4 30.8C8.4 20.5 14.4 11.4 23.6 6.4C25.2 5.5 27.2 6.1 28.1 7.7C28.7 8.7 28.4 9.8 27.4 10.6ZM55.4 10.6C52.2 13.8 49.8 18.2 49.4 23.2C53.9 24.1 57.2 27.9 57.2 32.8C57.2 38.4 52.7 42.8 47.1 42.8C41 42.8 36.4 37.8 36.4 30.8C36.4 20.5 42.4 11.4 51.6 6.4C53.2 5.5 55.2 6.1 56.1 7.7C56.7 8.7 56.4 9.8 55.4 10.6Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M23.6 7.8C15.5 12.2 10.2 20.3 10.2 29.6C10.2 32.6 11.1 35.1 12.6 37C11.4 34.9 10.8 32.3 10.8 29.4C10.8 20.6 15.8 12.9 23.6 8.6L23.6 7.8ZM51.6 7.8C43.5 12.2 38.2 20.3 38.2 29.6C38.2 32.6 39.1 35.1 40.6 37C39.4 34.9 38.8 32.3 38.8 29.4C38.8 20.6 43.8 12.9 51.6 8.6L51.6 7.8Z"
          fill={`url(#${highlightId})`}
        />
      </g>
    </svg>
  );
}

function GlossyStarRow({ rating }: { rating: number }) {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `star-gold-${uid}`;
  const count = Math.max(1, Math.min(5, Math.round(rating)));

  return (
    <div className={styles.starsRow} aria-label={`${rating} out of 5 stars`}>
      <svg className={styles.srOnlyDefs} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="38%" stopColor="#fbbf24" />
            <stop offset="78%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
      </svg>
      {Array.from({ length: count }).map((_, idx) => (
        <svg key={idx} className={styles.starIcon} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.4c.5 0 .95.28 1.17.73l2.33 4.72c.18.36.53.62.93.68l5.21.76c1.04.15 1.46 1.43.7 2.17l-3.77 3.67c-.29.28-.42.69-.35 1.09l.89 5.19c.18 1.04-.91 1.83-1.84 1.34l-4.66-2.45a1.3 1.3 0 0 0-1.22 0l-4.66 2.45c-.93.49-2.02-.3-1.84-1.34l.89-5.19a1.3 1.3 0 0 0-.35-1.09L1.66 11.46c-.76-.74-.34-2.02.7-2.17l5.21-.76c.4-.06.75-.32.93-.68l2.33-4.72A1.3 1.3 0 0 1 12 2.4Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      ))}
    </div>
  );
}

function AvatarMedallion() {
  const uid = React.useId().replace(/:/g, '');
  const avatarGradId = `avatar-blue-${uid}`;
  const swoopGradId = `avatar-swoop-${uid}`;

  return (
    <div className={styles.avatarMedallion} aria-hidden="true">
      <div className={styles.avatarOuterRing}>
        <div className={styles.avatarInnerDisk}>
          <svg className={styles.avatarSilhouette} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient
                id={avatarGradId}
                x1="18"
                y1="8"
                x2="46"
                y2="60"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="45%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="22" r="11" fill={`url(#${avatarGradId})`} />
            <path
              d="M12.5 55.5C13.6 43.2 21.8 36.5 32 36.5C42.2 36.5 50.4 43.2 51.5 55.5C46.2 59.6 39.4 62 32 62C24.6 62 17.8 59.6 12.5 55.5Z"
              fill={`url(#${avatarGradId})`}
            />
          </svg>
        </div>
      </div>
      <svg className={styles.avatarOrbitalSwoosh} viewBox="0 0 130 110" fill="none">
        <defs>
          <linearGradient
            id={swoopGradId}
            x1="6"
            y1="54"
            x2="112"
            y2="96"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M10 56C4 86 44 102 98 90"
          stroke={`url(#${swoopGradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function TestimonialCardContent({
  testimonial,
  titleId,
  contentId,
}: {
  testimonial: DummyTestimonial;
  titleId?: string;
  contentId?: string;
}) {
  return (
    <div className={styles.cardShell}>
      <div className={styles.cardFrameLayer} aria-hidden="true">
        <div className={styles.cardBackplate} />
        <div className={styles.cardRightEdgeRim} />
        <div className={styles.cardGlassBody}>
          <div className={styles.cardGlassSheen} />
        </div>
      </div>

      <GlossyQuoteMark direction="open" />
      <GlossyQuoteMark direction="close" />

      <div className={styles.cardInnerGrid}>
        <div className={styles.avatarColumn}>
          <AvatarMedallion />
        </div>

        <span className={styles.verticalDivider} aria-hidden="true" />

        <div className={styles.contentColumn}>
          <GlossyStarRow rating={testimonial.rating} />

          <div id={contentId} className={styles.quoteWrap}>
            <blockquote className={styles.quoteBlock}>
              &ldquo;{testimonial.description}&rdquo;
            </blockquote>
          </div>

          <div className={styles.authorBlock}>
            <span id={titleId} className={styles.authorName}>
              {testimonial.authorName}
            </span>
            <span className={styles.authorProfession}>{testimonial.profession}</span>
            <span className={styles.authorAccentLine} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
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
<<<<<<< HEAD
                  variant="frameless"
=======
                  variant="glass"
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                  index={index + 2}
                  data-testid={`testimonial-card-0${index + 1}`}
                  aria-labelledby={`card-${testimonial.id}-title`}
                  aria-describedby={`card-${testimonial.id}-content`}
                >
<<<<<<< HEAD
                  <TestimonialCardContent
                    testimonial={testimonial}
                    titleId={`card-${testimonial.id}-title`}
                    contentId={`card-${testimonial.id}-content`}
                  />
=======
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
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                </CardTransformed>
              ))}
            </CardsContainer>
          </div>
        </ContainerScroll>

        <div className={styles.reducedFallback} aria-hidden="true">
          {DUMMY_TESTIMONIALS.map((testimonial) => (
            <div key={`${testimonial.id}-reduced`} className={styles.reducedCard}>
<<<<<<< HEAD
              <TestimonialCardContent testimonial={testimonial} />
=======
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
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
            </div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
