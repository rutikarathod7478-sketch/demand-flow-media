import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { OptimizedImage } from '@/components/media/OptimizedImage';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_ARTICLES, getArticleBySlug } from '@/features/blog/blog.data';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { getCmsArticleBySlug } from '@/lib/cms/cmsStore';
import { linkifyEmails } from '@/lib/linkifyEmails';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';
import styles from './ArticleDetail.module.css';

export const dynamic = 'force-dynamic';
export const dynamicParams = true;

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article =
    (process.env.NODE_ENV !== 'test' ? getCmsArticleBySlug(slug) : undefined) ??
    getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: [article.category, ...article.tags, SITE_NAME],
    ogImage: article.image.src,
    type: 'article',
    publishedTime: article.publishedAt,
    authors: [article.author.name],
    tags: article.tags,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article =
    (process.env.NODE_ENV !== 'test' ? getCmsArticleBySlug(slug) : undefined) ??
    getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const relatedArticles = BLOG_ARTICLES.filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      const aSame = a.category === article.category ? 0 : 1;
      const bSame = b.category === article.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.excerpt,
          articleSection: article.category,
          datePublished: article.publishedAt,
          image: `${siteUrl}${article.image.src}`,
          author: {
            '@type': 'Organization',
            name: article.author.name,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: {
              '@type': 'ImageObject',
              url: `${siteUrl}/images/brand/demandflow-logo.svg`,
            },
          },
          mainEntityOfPage: `${siteUrl}/blog/${article.slug}`,
        }}
      />
      {article.faqItems && article.faqItems.length > 0 ? (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqItems.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }}
        />
      ) : null}
      <Navbar />
      <main id="main-content" className={styles.articlePage}>
        <HomeIqaSectionBackdrop
          variant="waveA"
          priority
          testId="blog-article-iqa-backdrop"
        />
        <ErrorBoundary fallbackTitle="Unable to display this article.">
          <article className={styles.inner} data-testid="blog-article-detail">
            <Link
              href="/blog"
              className={styles.backLink}
              data-testid="article-back-link"
            >
              &larr; Back to Blog
            </Link>

            <header className={styles.header}>
              <div className={styles.topBadges}>
                <span className={styles.categoryBadge}>{article.category}</span>
                {article.isSampleContent ? (
                  <span className={styles.sampleTag}>Sample Editorial Content</span>
                ) : null}
              </div>

              <h1 className={styles.title}>{article.title}</h1>
              <p className={styles.excerpt}>{article.excerpt}</p>

              <div className={styles.metaRow}>
                <span className={styles.authorName}>{article.author.name}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{article.author.role}</span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
                <span aria-hidden="true">&middot;</span>
                <span>{article.readingTimeMinutes} min read</span>
              </div>
            </header>

            <div className={styles.heroImageWrap}>
              <OptimizedImage
                asset={article.image}
                sizes="(max-width: 880px) 100vw, 820px"
                priority
                className={styles.heroImage}
              />
            </div>

            <div className={styles.body}>
              {article.sections.map((section) => (
                <section key={section.heading} className={styles.section}>
                  <h2 className={styles.sectionHeading}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={`${section.heading}-${idx}`} className={styles.paragraph}>
                      {linkifyEmails(paragraph)}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {article.takeaways && article.takeaways.length > 0 ? (
              <aside className={styles.takeaways} aria-label="Key takeaways">
                <h2 className={styles.takeawaysHeading}>Key takeaways</h2>
                <ul className={styles.takeawaysList}>
                  {article.takeaways.map((takeaway) => (
                    <li key={takeaway} className={styles.takeawaysItem}>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            {article.tags.length > 0 ? (
              <div className={styles.tagList} aria-label="Article topics">
                {article.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            {relatedArticles.length > 0 ? (
              <nav className={styles.related} aria-label="Related articles">
                <h2 className={styles.relatedHeading}>Keep reading</h2>
                <ul className={styles.relatedList}>
                  {relatedArticles.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/blog/${item.slug}`} className={styles.relatedLink}>
                        <span className={styles.relatedTitle}>{item.title}</span>
                        <span className={styles.relatedMeta}>
                          {item.category} · {item.readingTimeMinutes} min read
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <section className={styles.ctaCard} aria-label="Talk to our team">
              <div className={styles.ctaTextCol}>
                <h2 className={styles.ctaHeading}>
                  <span className={styles.ctaHeadingLine}>See How Signal-Qualified</span>
                  <span className={styles.ctaHeadingHighlight}>Pipeline Works.</span>
                </h2>
                <p className={styles.ctaCopy}>
                  DemandFlow Media builds pipeline for B2B software companies using intent
                  signals, buying-group coverage and human-validated sales handoffs. Talk
                  to our team about your target accounts.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a
                  href="mailto:sales@demandflowmedia.com"
                  className={styles.signalAuditBtn}
                >
                  <span className={styles.btnCurtainClip} aria-hidden="true">
                    <span className={styles.btnCurtain} />
                  </span>
                  <span className={styles.btnMainLabel}>Talk to Our Sales Team</span>
                  <span className={styles.btnDivider} aria-hidden="true" />
                  <span className={styles.btnArrowBox} aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={styles.ctaArrow}
                    >
                      <path
                        d="M7 17L17 7M9 7H17V15"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
                <Link href="/services" className={styles.ctaSecondaryLink}>
                  Explore Our Services
                </Link>
              </div>
            </section>
          </article>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
