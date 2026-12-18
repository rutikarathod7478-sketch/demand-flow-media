import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '@/features/blog/blog.data';
import { BlogDirectorySection } from '@/features/blog/BlogDirectorySection';
import { BlogFaqSection } from '@/features/blog/BlogFaqSection';
import { BlogHeroSection } from '@/features/blog/BlogHeroSection';
<<<<<<< HEAD
import { getPublishedBlogArticlesFromStore } from '@/lib/cms/cmsStore';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const dynamic = 'force-dynamic';

=======
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
export const metadata: Metadata = buildPageMetadata({
  title: 'Blog | Insights That Drive B2B Growth',
  description:
    'Read signal-qualified B2B demand generation, Intent-Qualified Account (IQA), buying group marketing, programmatic ABM, email outreach, PQL, and SaaS growth insights from DemandFlow Media.',
  path: '/blog',
  keywords: [
    ...BLOG_CATEGORIES,
    'B2B Insights',
    'Signal-Qualified Pipeline',
    'DemandFlow Media Blog',
  ],
});

export default function BlogPage() {
  const siteUrl = getSiteUrl();
<<<<<<< HEAD
  const articles =
    process.env.NODE_ENV === 'test'
      ? BLOG_ARTICLES
      : getPublishedBlogArticlesFromStore().articles;
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `${SITE_NAME} Insights & B2B Knowledge Hub`,
          url: `${siteUrl}/blog`,
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: {
              '@type': 'ImageObject',
              url: `${siteUrl}/images/brand/demandflow-logo.svg`,
            },
          },
<<<<<<< HEAD
          blogPost: articles.slice(0, 6).map((article) => ({
=======
          blogPost: BLOG_ARTICLES.slice(0, 6).map((article) => ({
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.excerpt,
            datePublished: article.publishedAt,
            url: `${siteUrl}/blog/${article.slug}`,
          })),
        }}
      />
      <Navbar />
      <main id="main-content">
        <ErrorBoundary fallbackTitle="Unable to display the blog page.">
          <BlogHeroSection />
<<<<<<< HEAD
          <BlogDirectorySection articles={articles} />
=======
          <BlogDirectorySection articles={BLOG_ARTICLES} />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
          <BlogFaqSection />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
