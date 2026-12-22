                                                                                                                                          // @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { metadata as blogMeta } from '@/app/blog/page';
import { generateMetadata as generateArticleMeta } from '@/app/blog/[slug]/page';
import { metadata as careersMeta } from '@/app/careers/page';
import { metadata as contactMeta } from '@/app/contact-us/page';
import { metadata as foundationDemoMeta } from '@/app/foundation-demo/page';
import { metadata as homeMeta } from '@/app/page';
import { metadata as presenterDemoMeta } from '@/app/presenter-demo/page';
import { metadata as privacyMeta } from '@/app/privacy-policy/page';
import robots from '@/app/robots';
import ServicesPage, { metadata as servicesMeta } from '@/app/services/page';
import sitemap from '@/app/sitemap';
import { metadata as systemStatusMeta } from '@/app/system-status/page';
import { metadata as termsMeta } from '@/app/terms/page';
import { metadata as whoMeta } from '@/app/who-we-are/page';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BLOG_ARTICLES } from '@/features/blog/blog.data';

vi.mock('next/navigation', () => ({
  usePathname: () => '/services',
}));

beforeAll(() => {
  if (typeof window.IntersectionObserver === 'undefined') {
    window.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = '';
      thresholds = [];
    } as unknown as typeof window.IntersectionObserver;
  }
});

describe('Sitewide SEO, Brand Logo, Sitemap, and Services Anchor Verification', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders DemandFlow Media logo image asset with accessible alt text', () => {
    render(<BrandLogo />);
    const logoImg = screen.getByAltText('DemandFlow Media logo') as HTMLImageElement;
    expect(logoImg.getAttribute('src')).toContain('/images/brand/demandflow-logo.svg');
  });

  it('defines canonical SEO, OpenGraph, and Twitter metadata on all public pages and noindex on internal pages', async () => {
    const publicMetadataList = [
      { route: '/', meta: homeMeta },
      { route: '/who-we-are', meta: whoMeta },
      { route: '/services', meta: servicesMeta },
      { route: '/blog', meta: blogMeta },
      { route: '/careers', meta: careersMeta },
      { route: '/contact-us', meta: contactMeta },
      { route: '/privacy-policy', meta: privacyMeta },
      { route: '/terms', meta: termsMeta },
    ];

    for (const { route, meta } of publicMetadataList) {
      expect(meta.title, `${route} title`).toBeTruthy();
      expect(meta.description, `${route} description`).toBeTruthy();
      const expectedCanonical =
        route === '/blog' ? 'https://demandflowmedia.com/blog' : route;
      expect(meta.alternates?.canonical, `${route} canonical`).toBe(expectedCanonical);
      expect(meta.openGraph, `${route} openGraph`).toBeTruthy();
      expect(meta.twitter, `${route} twitter`).toBeTruthy();
    }

    const firstArticle = BLOG_ARTICLES[0]!;
    const articleMeta = await generateArticleMeta({
      params: Promise.resolve({ slug: firstArticle.slug }),
    });
    expect(articleMeta.alternates?.canonical).toBe(`/blog/${firstArticle.slug}`);
    expect(articleMeta.openGraph).toBeTruthy();

    for (const demoMeta of [foundationDemoMeta, presenterDemoMeta, systemStatusMeta]) {
      expect(demoMeta.robots).toEqual({ index: false, follow: false });
    }
  });

  it('generates sitemap entries for all public pages and articles, plus valid robots rules', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.some((u) => u.endsWith('/services'))).toBe(true);
    expect(urls.some((u) => u.endsWith('/blog'))).toBe(true);
    expect(urls.some((u) => u.endsWith(`/blog/${BLOG_ARTICLES[0]!.slug}`))).toBe(true);
    expect(entries.length).toBe(8 + BLOG_ARTICLES.length);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toContain('/sitemap.xml');
  });

  it('renders /services sections matching all 5 Footer & Homepage anchor hashes', () => {
    const { container } = render(<ServicesPage />);

    for (const id of [
      'abm',
      'email-marketing',
      'content-syndication',
      'b2b-lead-generation',
      'demand-generation',
    ]) {
      expect(container.querySelector(`#${id}`)).toBeTruthy();
    }
  });
});
