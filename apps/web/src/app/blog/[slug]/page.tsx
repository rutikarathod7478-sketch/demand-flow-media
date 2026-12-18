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
<<<<<<< HEAD
import { getCmsArticleBySlug } from '@/lib/cms/cmsStore';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';
import styles from './ArticleDetail.module.css';

export const dynamic = 'force-dynamic';
export const dynamicParams = true;

=======
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';
import styles from './ArticleDetail.module.css';

>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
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
<<<<<<< HEAD
  const article =
    (process.env.NODE_ENV !== 'test' ? getCmsArticleBySlug(slug) : undefined) ??
    getArticleBySlug(slug);
=======
  const article = getArticleBySlug(slug);
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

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
<<<<<<< HEAD
  const article =
    (process.env.NODE_ENV !== 'test' ? getCmsArticleBySlug(slug) : undefined) ??
    getArticleBySlug(slug);
=======
  const article = getArticleBySlug(slug);
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

  if (!article) {
    notFound();
  }

  const siteUrl = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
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
      <Navbar />
      <main id="main-content" className={styles.articlePage}>
<<<<<<< HEAD
        <HomeIqaSectionBackdrop
          variant="waveA"
          priority
          testId="blog-article-iqa-backdrop"
        />
=======
        <HomeIqaSectionBackdrop variant="waveA" priority testId="blog-article-iqa-backdrop" />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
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
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {article.tags.length > 0 ? (
              <div className={styles.tagList} aria-label="Article topics">
                {article.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </article>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
