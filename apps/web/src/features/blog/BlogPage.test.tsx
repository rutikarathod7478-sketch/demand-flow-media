// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import BlogPage from '@/app/blog/page';
import BlogArticlePage from '@/app/blog/[slug]/page';
import {
  BLOG_ARTICLES,
  BLOG_FILTER_CATEGORIES,
  getFeaturedArticle,
} from '@/features/blog/blog.data';

vi.mock('next/navigation', () => ({
  usePathname: () => '/blog',
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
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

describe('DemandFlow Media Blog Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('reuses the 6-item navbar (with Blog active) and renders Hero -> Recently Blogs -> FAQ -> Footer in sequence', () => {
    const { container } = render(<BlogPage />);

    const navLinks = screen
      .getByRole('navigation', { name: 'Primary Navigation' })
      .querySelectorAll('a');
    expect(Array.from(navLinks).map((a) => a.textContent)).toEqual([
      'Home',
      'Services',
      'Blog',
      'Who We Are',
      'Careers',
      'Contact Us',
    ]);
    expect(
      screen
        .getByRole('navigation', { name: 'Primary Navigation' })
        .querySelector('a[href="/blog"]')
        ?.getAttribute('aria-current'),
    ).toBe('page');

    const mainSections = Array.from(container.querySelectorAll('main > section'));
    expect(mainSections.map((el) => el.getAttribute('data-testid'))).toEqual([
      'blog-hero-section',
      'blog-directory-section',
      'blog-faq-section',
      'final-cta-section',
    ]);
    expect(screen.getByTestId('site-footer')).toBeTruthy();
  });

  it('renders the Blog Hero, Recently Blogs heading, and Blog FAQ accordion interactions', () => {
    render(<BlogPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Blog',
      }),
    ).toBeTruthy();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Recently Blogs',
      }),
    ).toBeTruthy();

    const secondFaqButton = screen.getByRole('button', {
      name: /Why do these articles emphasize buying signals over traditional MQLs\?/i,
    });
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(secondFaqButton);
    expect(secondFaqButton.getAttribute('aria-expanded')).toBe('true');
  });

  it('provides all category filters, pagination Load More, combined search filtering, and empty-state reset', () => {
    render(<BlogPage />);

    expect(screen.getByTestId('category-chip-All')).toBeTruthy();
    for (const category of BLOG_FILTER_CATEGORIES) {
      expect(screen.getByTestId(`category-chip-${category}`)).toBeTruthy();
    }

    const gridBefore = screen.getByTestId('blog-articles-grid');
    expect(gridBefore.querySelectorAll('article').length).toBe(6);

    fireEvent.click(screen.getByTestId('blog-load-more'));
    expect(
      screen.getByTestId('blog-articles-grid').querySelectorAll('article').length,
    ).toBe(BLOG_ARTICLES.length);

    fireEvent.click(screen.getByTestId('category-chip-Buyer behavior'));
    const buyerCards = screen
      .getByTestId('blog-articles-grid')
      .querySelectorAll('article');
    expect(buyerCards.length).toBeGreaterThan(0);

    const searchInput = screen.getByTestId('blog-search-input');
    fireEvent.change(searchInput, { target: { value: 'agents' } });
    expect(
      screen.getByTestId('blog-articles-grid').querySelectorAll('article').length,
    ).toBe(1);

    fireEvent.change(searchInput, { target: { value: 'nonexistent-keyword-xyz' } });
    expect(screen.getByTestId('blog-empty-state')).toBeTruthy();

    fireEvent.click(screen.getByTestId('blog-reset-filters'));
    expect(
      screen.getByTestId('blog-articles-grid').querySelectorAll('article').length,
    ).toBe(6);
  });

  it('renders individual blog article detail pages by slug', async () => {
    const sample = BLOG_ARTICLES[1] ?? getFeaturedArticle();
    const ui = await BlogArticlePage({
      params: Promise.resolve({ slug: sample.slug }),
    });
    render(ui);

    expect(screen.getByTestId('blog-article-detail')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1, name: sample.title })).toBeTruthy();
    expect(screen.getByTestId('article-back-link').getAttribute('href')).toBe('/blog');
  });
});
