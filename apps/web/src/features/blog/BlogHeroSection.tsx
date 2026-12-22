'use client';

import { MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { usePublicCms } from '@/lib/cms/usePublicCms';
import { BLOG_ARTICLES } from './blog.data';
import styles from './BlogHeroSection.module.css';

const DEFAULT_FEATURED_DECK = [BLOG_ARTICLES[0]!, BLOG_ARTICLES[1]!, BLOG_ARTICLES[2]!];

function scrollToDirectory() {
  if (typeof document === 'undefined') return;
  const target = document.getElementById('recent-blogs-heading');
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function BlogHeroSection() {
  const cms = usePublicCms();
  const deckArticles = (() => {
    if (!cms?.articles || cms.articles.length === 0) return DEFAULT_FEATURED_DECK;
    const featured = cms.articles.filter((a) => a.featured);
    const rest = cms.articles.filter((a) => !a.featured);
    return [...featured, ...rest].slice(0, 3);
  })();
  const [activeIdx, setActiveIdx] = useState(0);
  const total = deckArticles.length;

  const stepDeck = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  const activeArticle = deckArticles[activeIdx] ?? deckArticles[0]!;

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.heroSection}
        aria-labelledby="blog-hero-heading"
        data-testid="blog-hero-section"
      >
        <HomeIqaSectionBackdrop
          variant="waveA"
          priority
          testId="blog-iqa-backdrop-hero"
        />

        <div className={styles.inner}>
          <motion.div
            className={styles.copyColumn}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>
              <span className={styles.liveDot} aria-hidden="true" />
              DemandFlow Media Knowledge Hub
            </span>

            <h1 id="blog-hero-heading" className={styles.heading}>
              Blog
            </h1>

            <p className={styles.description}>
              <strong>What B2B demand teams need to know before 2027.</strong> Forrester
              predicts that AI agents will play a role in most B2B purchases by 2027. We
              looked at what that means for demand generation teams at enterprise and SMB
              software companies, and what to change before your 2027 plan is set.
            </p>

            <p className={styles.byline}>
              By the DemandFlow Media team · Updated December 2026 ·{' '}
              <Link href="/services">Services</Link> ·{' '}
              <Link href="/who-we-are">Who We Are</Link> ·{' '}
              <Link href="/contact-us">Contact Us</Link>
            </p>

            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.primaryCta}
                onClick={scrollToDirectory}
              >
                <span>Read the 2027 series</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 5V19M6 13L12 19L18 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <a href="mailto:sales@demandflowmedia.com" className={styles.secondaryCta}>
                Talk to Our Sales Team
              </a>
            </div>

            <dl className={styles.mastheadStats}>
              <div className={styles.statItem}>
                <dt className={styles.statLabel}>Latest dispatch</dt>
                <dd className={styles.statValue}>{activeArticle.publishedLabel}</dd>
              </div>
              <div className={styles.statItem}>
                <dt className={styles.statLabel}>Featured playbooks</dt>
                <dd className={styles.statValue}>0{total} on deck</dd>
              </div>
              <div className={styles.statItem}>
                <dt className={styles.statLabel}>Updated</dt>
                <dd className={styles.statValue}>Dec 2026</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            className={styles.dispatchColumn}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
            aria-label="Featured Playbooks Dispatch Desk"
            data-testid="blog-hero-cover-deck"
          >
            <div className={styles.dispatchPanel}>
              <div className={styles.dispatchHeader}>
                <span className={styles.dispatchKicker}>Featured Dispatches</span>
                <span className={styles.dispatchCounter}>
                  0{activeIdx + 1} / 0{total}
                </span>
              </div>

              <ul
                className={styles.dispatchList}
                role="listbox"
                aria-label="Featured articles"
              >
                {deckArticles.map((article, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <li key={article.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`${styles.dispatchRow} ${
                          isActive ? styles.dispatchRowActive : ''
                        }`}
                        onClick={() => setActiveIdx(idx)}
                      >
                        <span className={styles.dispatchThumb} aria-hidden="true">
                          <Image
                            src={article.image.src}
                            alt=""
                            width={96}
                            height={72}
                            unoptimized={
                              article.image.src.startsWith('/uploads/') ||
                              article.image.src.startsWith('http')
                            }
                            className={styles.dispatchThumbImg}
                          />
                        </span>
                        <span className={styles.dispatchRowBody}>
                          <span className={styles.dispatchMeta}>
                            <span className={styles.dispatchCategory}>
                              {article.category}
                            </span>
                            <span className={styles.dispatchTime}>
                              {article.readingTimeMinutes} min
                            </span>
                          </span>
                          <span className={styles.dispatchTitle}>{article.title}</span>
                          {isActive && (
                            <span className={styles.dispatchExcerpt}>
                              {article.excerpt}
                            </span>
                          )}
                        </span>
                        <span
                          className={`${styles.dispatchIndex} ${
                            isActive ? styles.dispatchIndexActive : ''
                          }`}
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.dispatchFooter}>
                <span className={styles.dispatchDate}>
                  {activeArticle.publishedLabel}
                </span>
                <div className={styles.dispatchNav}>
                  <button
                    type="button"
                    className={styles.dispatchArrow}
                    onClick={() => stepDeck(-1)}
                    aria-label="Previous featured article"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M15 6L9 12L15 18"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <Link
                    href={`/blog/${activeArticle.slug}`}
                    className={styles.dispatchReadLink}
                  >
                    Read Issue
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
                  <button
                    type="button"
                    className={styles.dispatchArrow}
                    onClick={() => stepDeck(1)}
                    aria-label="Next featured article"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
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
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
