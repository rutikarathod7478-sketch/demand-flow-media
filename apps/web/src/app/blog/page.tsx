import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_ARTICLES } from '@/features/blog/blog.data';
import { BlogDirectorySection } from '@/features/blog/BlogDirectorySection';
import { BlogFaqSection } from '@/features/blog/BlogFaqSection';
import { BlogHeroSection } from '@/features/blog/BlogHeroSection';
import { FinalCtaSection } from '@/features/home/FinalCtaSection';
import { getPublishedBlogArticlesFromStore } from '@/lib/cms/cmsStore';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'B2B Demand Generation Insights for 2027 | DemandFlow Media',
  absoluteTitle: true,
  description:
    'Practical reads on AI buyers, buying groups, intent signals, email rules and pipeline strategy for B2B demand and lead generation leaders.',
  path: '/blog',
  canonicalUrl: 'https://demandflowmedia.com/blog',
  ogImage: '/images/blog/cover-01-iqa-signals.jpg',
  ogImageAlt: 'Abstract wave and signal illustration for the DemandFlow Media blog.',
  keywords: [
    'B2B demand generation trends 2027',
    'B2B marketing trends 2027',
    'buying group marketing',
    'answer engine optimization B2B',
    'signal-based outbound',
    'intent-qualified accounts',
  ],
});

export default function BlogPage() {
  const siteUrl = getSiteUrl();
  const articles =
    process.env.NODE_ENV === 'test'
      ? BLOG_ARTICLES
      : getPublishedBlogArticlesFromStore().articles;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'B2B Demand Generation Insights for 2027 | DemandFlow Media',
          description:
            'Practical reads on AI buyers, buying groups, intent signals, email rules and pipeline strategy for B2B demand and lead generation leaders.',
          url: `${siteUrl}/blog`,
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: siteUrl,
            logo: {
              '@type': 'ImageObject',
              url: `${siteUrl}/images/brand/demandflow-logo.svg`,
            },
          },
          blogPost: articles.map((article) => ({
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
          <BlogDirectorySection articles={articles} />
          <BlogFaqSection />
          <FinalCtaSection />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
