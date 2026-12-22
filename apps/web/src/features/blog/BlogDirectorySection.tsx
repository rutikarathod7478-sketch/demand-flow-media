'use client';

import { useMemo, useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { usePublicCms } from '@/lib/cms/usePublicCms';
import { ArticleCard } from './ArticleCard';
import {
  BLOG_FILTER_CATEGORIES,
  BLOG_FILTER_CATEGORY_MAP,
  type BlogArticle,
  type BlogFilterCategory,
} from './blog.data';
import styles from './BlogDirectorySection.module.css';

const PAGE_SIZE = 6;

export interface BlogDirectorySectionProps {
  articles: readonly BlogArticle[];
}

export function BlogDirectorySection({ articles }: BlogDirectorySectionProps) {
  const cms = usePublicCms();
  const activeArticles = cms?.articles ?? articles;
  const activeCategories = useMemo(() => [...BLOG_FILTER_CATEGORIES], []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | string>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return activeArticles.filter((article) => {
      const mappedTargets =
        selectedCategory !== 'All'
          ? (BLOG_FILTER_CATEGORY_MAP[selectedCategory as BlogFilterCategory] ?? [])
          : [];
      const matchesCategory =
        selectedCategory === 'All' ||
        article.category === selectedCategory ||
        mappedTargets.includes(article.category);

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.author.name,
        ...article.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeArticles, searchQuery, selectedCategory]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleCategoryChange = (category: 'All' | string) => {
    setSelectedCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      className={styles.directorySection}
      aria-labelledby="recent-blogs-heading"
      data-testid="blog-directory-section"
    >
      <HomeIqaSectionBackdrop
        variant="waveB"
        flipX
        testId="blog-iqa-backdrop-directory"
      />
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionKicker}>Latest Publications</p>
          <h2 id="recent-blogs-heading" className={styles.sectionHeading}>
            Recently Blogs
          </h2>
          <p className={styles.sectionSubtitle}>
            Recently published guides on Intent-Qualified Accounts, buying group coverage,
            programmatic ABM, and CRM-ready pipeline delivery.
          </p>
        </div>

        <div className={styles.controlsHeader}>
          <div className={styles.searchBarRow}>
            <div className={styles.searchInputWrap}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={styles.searchIcon}
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M20 20L16.5 16.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search B2B marketing, demand gen, ABM, or SaaS articles..."
                aria-label="Search blog articles"
                className={styles.searchInput}
                data-testid="blog-search-input"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className={styles.clearButton}
                  aria-label="Clear search query"
                >
                  Clear
                </button>
              ) : null}
            </div>

            <p
              className={styles.resultCount}
              aria-live="polite"
              data-testid="blog-result-count"
            >
              Showing {visibleArticles.length} of {filteredArticles.length} article
              {filteredArticles.length === 1 ? '' : 's'}
            </p>
          </div>

          <div
            className={styles.categoryBar}
            role="group"
            aria-label="Filter articles by category"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              aria-pressed={selectedCategory === 'All'}
              className={`${styles.categoryChip} ${
                selectedCategory === 'All' ? styles.categoryChipActive : ''
              }`}
              data-testid="category-chip-All"
            >
              All
            </button>
            {activeCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isSelected}
                  className={`${styles.categoryChip} ${
                    isSelected ? styles.categoryChipActive : ''
                  }`}
                  data-testid={`category-chip-${category}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className={styles.emptyState} data-testid="blog-empty-state">
            <h2 className={styles.emptyTitle}>No matching articles found</h2>
            <p className={styles.emptyCopy}>
              Try adjusting your search keywords or switching back to all B2B categories.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className={styles.resetButton}
              data-testid="blog-reset-filters"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className={styles.grid} data-testid="blog-articles-grid">
              {visibleArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {hasMore ? (
              <div className={styles.loadMoreRow}>
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className={styles.loadMoreBtn}
                  data-testid="blog-load-more"
                >
                  Load More Articles
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
