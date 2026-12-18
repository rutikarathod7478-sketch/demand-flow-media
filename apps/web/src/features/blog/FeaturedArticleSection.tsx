import Link from 'next/link';
import { OptimizedImage } from '@/components/media/OptimizedImage';
import type { BlogArticle } from './blog.data';
import styles from './FeaturedArticleSection.module.css';

export interface FeaturedArticleSectionProps {
  article: BlogArticle;
}

export function FeaturedArticleSection({ article }: FeaturedArticleSectionProps) {
  return (
    <section
      className={styles.featuredSection}
      aria-labelledby="featured-article-heading"
      data-testid="featured-article-section"
    >
      <div className={styles.inner}>
        <div className={styles.sectionLabelRow}>
          <p className={styles.sectionLabel}>Featured Article</p>
          {article.isSampleContent ? (
            <span className={styles.sampleTag}>Sample Editorial Content</span>
          ) : null}
        </div>

        <article className={styles.editorialCard}>
          <div className={styles.mediaWrap}>
            <OptimizedImage
              asset={article.image}
              sizes="(max-width: 1024px) 100vw, 56vw"
              priority
              className={styles.imageFrame}
            />
          </div>

          <div className={styles.contentCol}>
            <span className={styles.categoryBadge}>{article.category}</span>

            <h2 id="featured-article-heading" className={styles.title}>
              {article.title}
            </h2>

            <p className={styles.excerpt}>{article.excerpt}</p>

            <div className={styles.metaRow}>
              <span className={styles.authorName}>{article.author.name}</span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readingTimeMinutes} min read</span>
            </div>

            <Link
              href={`/blog/${article.slug}`}
              className={styles.readCta}
              data-testid="featured-read-cta"
            >
              <span>Read Article</span>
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
        </article>
      </div>
    </section>
  );
}
