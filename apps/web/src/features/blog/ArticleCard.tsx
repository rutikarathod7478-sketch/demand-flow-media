'use client';

import ReadingMorphCard, {
  type ReadingScene,
  type ReadingStat,
} from '@/components/ui/reading-morph-card';
import { BLOG_ARTICLES, type BlogArticle } from './blog.data';
import styles from './ArticleCard.module.css';

export interface ArticleCardProps {
  article: BlogArticle;
}

const SHORT_CATEGORY_LABEL: Record<string, string> = {
  'Buyer behavior': 'Buyers',
  'Search and visibility': 'AEO & GEO',
  'Account strategy': 'ABM',
  'Content and trust': 'Proof',
  Outbound: 'Outbound',
  'Signals and data': 'Signals',
  'Pipeline strategy': 'Pipeline',
  Email: 'Email',
  'Data and compliance': 'Privacy',
  'Sales alignment': 'Sales',
};

function buildArticleScenes(article: BlogArticle): ReadingScene[] {
  const primary: ReadingScene = {
    src: article.image.src,
    alt: article.image.alt,
  };
  const others = BLOG_ARTICLES.filter((item) => item.id !== article.id);
  const start = BLOG_ARTICLES.findIndex((item) => item.id === article.id);
  const offset = start >= 0 ? start % others.length : 0;
  const related = [...others.slice(offset), ...others.slice(0, offset)]
    .slice(0, 3)
    .map((item) => ({
      src: item.image.src,
      alt: item.image.alt,
    }));

  return [primary, ...related];
}

function buildArticleStats(article: BlogArticle): ReadingStat[] {
  const shortCat = SHORT_CATEGORY_LABEL[article.category] ?? article.category;
  return [
    { value: `${article.readingTimeMinutes} min`, label: 'Read Time' },
    { value: article.publishedLabel, label: 'Published' },
    { value: shortCat, label: 'Track' },
    {
      value: `${article.sections.length} Sections`,
      label: 'Playbook',
      restOnly: true,
    },
  ];
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className={styles.cardWrap} data-testid={`article-card-${article.slug}`}>
      <ReadingMorphCard
        title={article.title}
        author={`${article.category} · ${article.author.name}`}
        synopsis={article.excerpt}
        stats={buildArticleStats(article)}
        scenes={buildArticleScenes(article)}
        resumeLabel="Read More"
        actionHref={`/blog/${article.slug}`}
        width="100%"
        height="444px"
        fontHref={null}
      />
    </article>
  );
}
