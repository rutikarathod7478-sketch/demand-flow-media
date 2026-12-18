'use client';

import { MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
<<<<<<< HEAD
import { usePublicCms } from '@/lib/cms/usePublicCms';
import { BLOG_ARTICLES } from './blog.data';
import styles from './BlogHeroSection.module.css';

const DEFAULT_FEATURED_DECK = [BLOG_ARTICLES[0]!, BLOG_ARTICLES[1]!, BLOG_ARTICLES[4]!];
=======
import { BLOG_ARTICLES } from './blog.data';
import styles from './BlogHeroSection.module.css';

const FEATURED_DECK = [BLOG_ARTICLES[0]!, BLOG_ARTICLES[1]!, BLOG_ARTICLES[4]!];
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

function scrollToDirectory() {
  if (typeof document === 'undefined') return;
  const target = document.getElementById('recent-blogs-heading');
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function BlogHeroSection() {
<<<<<<< HEAD
  const cms = usePublicCms();
  const deckArticles = (() => {
    if (!cms?.articles || cms.articles.length === 0) return DEFAULT_FEATURED_DECK;
    const featured = cms.articles.filter((a) => a.featured);
    const rest = cms.articles.filter((a) => !a.featured);
    return [...featured, ...rest].slice(0, 3);
  })();
  const [activeIdx, setActiveIdx] = useState(0);
  const total = deckArticles.length;
=======
  const [activeIdx, setActiveIdx] = useState(0);
  const total = FEATURED_DECK.length;
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

  const stepDeck = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.heroSection}
        aria-labelledby="blog-hero-heading"
        data-testid="blog-hero-section"
      >
<<<<<<< HEAD
        <HomeIqaSectionBackdrop
          variant="waveA"
          priority
          testId="blog-iqa-backdrop-hero"
        />
=======
        <HomeIqaSectionBackdrop variant="waveA" priority testId="blog-iqa-backdrop-hero" />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

        <div className={styles.inner}>
          <motion.div
            className={styles.copyColumn}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>DemandFlow Media Knowledge Hub</span>

            <h1 id="blog-hero-heading" className={styles.heading}>
              Insights That Drive <span className={styles.headingAccent}>B2B Growth</span>
            </h1>

            <p className={styles.description}>
              Signal-qualified demand playbooks, research frameworks, and practical guides
              on Intent-Qualified Accounts (IQAs), Buying Group Marketing, programmatic
              ABM, PQL capture, and measurable SaaS revenue growth.
            </p>

            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.primaryCta}
                onClick={scrollToDirectory}
              >
                <span>Explore Playbooks</span>
<<<<<<< HEAD
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
=======
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                  <path
                    d="M12 5V19M6 13L12 19L18 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <Link href="/contact-us" className={styles.secondaryCta}>
                Request Signal Audit
              </Link>
            </div>
          </motion.div>

          <motion.div
            className={styles.deckColumn}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
            aria-label="Featured Playbooks Cover Deck"
            data-testid="blog-hero-cover-deck"
          >
            <div className={styles.deckStage}>
<<<<<<< HEAD
              {deckArticles.map((article, idx) => {
=======
              {FEATURED_DECK.map((article, idx) => {
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                const offset = (idx - activeIdx + total) % total;
                const slotClass =
                  offset === 0
                    ? styles.deckCardFront
                    : offset === 1
                      ? styles.deckCardMid
                      : styles.deckCardBack;
                const isFront = offset === 0;

                return (
                  <div
                    key={article.id}
                    className={`${styles.deckCard} ${slotClass}`}
                    aria-hidden={!isFront}
                    onClick={isFront ? undefined : () => setActiveIdx(idx)}
                  >
                    <div className={styles.deckMedia}>
                      <Image
                        src={article.image.src}
                        alt={article.image.alt}
                        width={article.image.width}
                        height={article.image.height}
                        priority={idx === 0}
<<<<<<< HEAD
                        unoptimized={
                          article.image.src.startsWith('/uploads/') ||
                          article.image.src.startsWith('http')
                        }
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                        className={styles.deckImage}
                      />
                      <div className={styles.deckImageScrim} aria-hidden="true" />
                      <span className={styles.deckCategoryPill}>{article.category}</span>
                      <span className={styles.deckTimePill}>
                        {article.readingTimeMinutes} min read
                      </span>
                    </div>

                    <div className={styles.deckBody}>
                      <h2 className={styles.deckTitle}>{article.title}</h2>
                      <p className={styles.deckExcerpt}>{article.excerpt}</p>
                      <div className={styles.deckFooter}>
                        <span className={styles.deckDate}>{article.publishedLabel}</span>
                        <Link
                          href={`/blog/${article.slug}`}
                          tabIndex={isFront ? 0 : -1}
                          className={styles.deckReadLink}
                        >
                          <span>Read Issue</span>
                          <svg
                            width="15"
                            height="15"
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
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.deckControls}>
              <div className={styles.deckArrows}>
                <button
                  type="button"
                  className={styles.deckArrowBtn}
                  onClick={() => stepDeck(-1)}
                  aria-label="Previous featured issue"
                >
<<<<<<< HEAD
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
=======
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                    <path
                      d="M15 6L9 12L15 18"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className={styles.deckArrowBtn}
                  onClick={() => stepDeck(1)}
                  aria-label="Next featured issue"
                >
<<<<<<< HEAD
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
=======
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                    <path
                      d="M9 6L15 12L9 18"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <span className={styles.deckCounter}>
                Featured Issue 0{activeIdx + 1} / 0{total}
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
