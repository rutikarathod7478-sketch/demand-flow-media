import fs from 'node:fs';
import path from 'node:path';
import { NAV_ITEMS, SERVICES_DROPDOWN_GROUPS } from '@/components/navigation/navItems';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
} from '@/features/blog/blog.data';
import { SAMPLE_JOB_OPENINGS } from '@/features/careers/careers.data';
import type {
  CmsAuthor,
  CmsBlogPost,
  CmsCareerPosition,
  CmsCategory,
  CmsFooterConfig,
  CmsMediaItem,
  CmsNavbarConfig,
  CmsStoreState,
} from './cmsTypes';

function resolveWebRoot(): string {
  const cwd = process.cwd();
  if (fs.existsSync(path.join(cwd, 'src', 'app'))) {
    return cwd;
  }
  const nested = path.join(cwd, 'apps', 'web');
  if (fs.existsSync(path.join(nested, 'src', 'app'))) {
    return nested;
  }
  return cwd;
}

export function getWebRootDir(): string {
  return resolveWebRoot();
}

function getStoreFilePath(): string {
  return path.join(resolveWebRoot(), '.data', 'cms-store.json');
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatPublishedLabel(isoOrDate: string): string {
  const date = new Date(isoOrDate);
  if (Number.isNaN(date.getTime())) return isoOrDate;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function createInitialCategories(): CmsCategory[] {
  const descriptions: Record<string, string> = {
    'B2B Marketing':
      'Enterprise revenue operations, funnel governance, and modern GTM architecture.',
    'Demand Generation':
      'Intent-Qualified Accounts (IQAs), buying signal orchestration, and pipeline velocity.',
    'Lead Generation':
      'Verified contact acquisition, multi-pass enrichment, and Sales Accepted Lead delivery.',
    'Account-Based Marketing':
      'Buying group mapping, programmatic ABM coverage, and multi-stakeholder orchestration.',
    'Email Marketing':
      'Signal-triggered executive sequences, deliverability hygiene, and reply conversion.',
    'Content Marketing':
      'PQL capture frameworks, buyer-stage research assets, and conversion guides.',
    'SaaS & Technology':
      'Enterprise cloud expansion, buying committee enablement, and ARR acceleration.',
  };

  return BLOG_CATEGORIES.map((name, index) => ({
    id: `cat-${index + 1}`,
    name,
    slug: slugifyText(name),
    description: descriptions[name] ?? `${name} insights and strategic playbooks.`,
    createdAt: '2026-12-01T09:00:00.000Z',
  }));
}

function createInitialAuthors(): CmsAuthor[] {
  const map = new Map<string, CmsAuthor>();
  let idx = 1;
  for (const article of BLOG_ARTICLES) {
    const key = article.author.name.toLowerCase();
    if (!map.has(key)) {
      const slug = slugifyText(article.author.name);
      map.set(key, {
        id: `author-${idx}`,
        name: article.author.name,
        photo: '/images/brand/demandflow-logo.svg',
        email: `${slug}@demandflowmedia.com`,
        shortBio: `${article.author.name} publishes research-backed playbooks on signal-qualified demand generation and enterprise B2B pipeline velocity.`,
        designation: article.author.role,
        createdAt: '2026-12-01T09:00:00.000Z',
      });
      idx += 1;
    }
  }
  return Array.from(map.values());
}

function createInitialMedia(): CmsMediaItem[] {
  const seedImages: Array<{ id: string; name: string; url: string; mimeType: string }> = [
    {
      id: 'media-logo-main',
      name: 'demandflow-logo.svg',
      url: '/images/brand/demandflow-logo.svg',
      mimeType: 'image/svg+xml',
    },
    {
      id: 'media-og-main',
      name: 'demandflow-og.svg',
      url: '/images/brand/demandflow-og.svg',
      mimeType: 'image/svg+xml',
    },
    {
      id: 'media-cover-01',
      name: 'cover-01-iqa-signals.jpg',
      url: '/images/blog/cover-01-iqa-signals.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-02',
      name: 'cover-02-buying-group-abm.jpg',
      url: '/images/blog/cover-02-buying-group-abm.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-03',
      name: 'cover-03-data-enrichment.jpg',
      url: '/images/blog/cover-03-data-enrichment.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-04',
      name: 'cover-04-signal-outbound.jpg',
      url: '/images/blog/cover-04-signal-outbound.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-05',
      name: 'cover-05-pql-capture.jpg',
      url: '/images/blog/cover-05-pql-capture.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-06',
      name: 'cover-06-sal-velocity.jpg',
      url: '/images/blog/cover-06-sal-velocity.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-07',
      name: 'cover-07-saas-expansion.jpg',
      url: '/images/blog/cover-07-saas-expansion.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-08',
      name: 'cover-08-layered-intent.jpg',
      url: '/images/blog/cover-08-layered-intent.jpg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'media-cover-09',
      name: 'cover-09-crm-architecture.jpg',
      url: '/images/blog/cover-09-crm-architecture.jpg',
      mimeType: 'image/jpeg',
    },
  ];

  return seedImages.map((item) => ({
    ...item,
    kind: 'image',
    sizeBytes: 48_000,
    uploadedAt: '2026-12-01T09:00:00.000Z',
  }));
}

function createInitialBlogs(
  categories: CmsCategory[],
  authors: CmsAuthor[],
): CmsBlogPost[] {
  return BLOG_ARTICLES.map((article) => {
    const cat = categories.find(
      (c) => c.name.toLowerCase() === article.category.toLowerCase(),
    );
    const author = authors.find(
      (a) => a.name.toLowerCase() === article.author.name.toLowerCase(),
    );
    return {
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      categoryId: cat?.id ?? categories[0]?.id ?? 'cat-1',
      categoryName: cat?.name ?? article.category,
      authorId: author?.id ?? authors[0]?.id ?? 'author-1',
      authorName: author?.name ?? article.author.name,
      authorRole: author?.designation ?? article.author.role,
      authorPhoto: author?.photo,
      status: 'published',
      publishedAt: article.publishedAt,
      publishedLabel: article.publishedLabel,
      readingTimeMinutes: article.readingTimeMinutes,
      featured: article.featured,
      isSampleContent: article.isSampleContent,
      coverImage: article.image.src,
      coverAlt: article.image.alt,
      tags: [...article.tags],
      sections: article.sections.map((s) => ({
        heading: s.heading,
        paragraphs: [...s.paragraphs],
      })),
      updatedAt: `${article.publishedAt}T10:00:00.000Z`,
    };
  });
}

export function getDefaultNavbarConfig(): CmsNavbarConfig {
  return {
    logo: {
      src: '/images/brand/demandflow-logo.svg',
      alt: 'DemandFlow Media logo',
      href: '/',
      width: 290,
      height: 102,
    },
    items: NAV_ITEMS.map((item, idx) => ({
      id: `nav-${idx + 1}`,
      label: item.label,
      href: item.href,
      visible: true,
    })),
    servicesDropdownGroups: SERVICES_DROPDOWN_GROUPS.map((group) => ({
      id: group.id,
      title: group.title,
      items: group.items.map((sub) => ({
        label: sub.label,
        subtitle: sub.subtitle,
        href: sub.href,
      })),
    })),
  };
}

export function getDefaultFooterConfig(): CmsFooterConfig {
  return {
    description:
      'DemandFlow Media is a B2B demand generation and lead generation partner connecting technology and enterprise organizations with qualified buyers.',
    socials: [
      {
        id: 'soc-linkedin',
        platform: 'linkedin',
        label: 'DemandFlow Media on LinkedIn',
        href: 'https://www.linkedin.com/company/demandflow-media/',
      },
      {
        id: 'soc-instagram',
        platform: 'instagram',
        label: 'DemandFlow Media on Instagram',
        href: 'https://www.instagram.com/demandflowmedia/',
      },
    ],
    quickLinks: NAV_ITEMS.map((item, idx) => ({
      id: `fq-${idx + 1}`,
      label: item.label,
      href: item.href,
    })),
    serviceLinks: [
      { id: 'fs-1', label: 'Account-Based Marketing (ABM)', href: '/services#abm' },
      { id: 'fs-2', label: 'Email Marketing', href: '/services#email-marketing' },
      { id: 'fs-3', label: 'Content Syndication', href: '/services#content-syndication' },
      { id: 'fs-4', label: 'B2B Lead Generation', href: '/services#b2b-lead-generation' },
      { id: 'fs-5', label: 'Demand Generation', href: '/services#demand-generation' },
    ],
    contactEmail: 'info@demandflowmedia.com',
    contactEmailLabel: '',
    contactPhone: '+1 (000) 000-0000',
    contactPhoneLabel: 'Phone Placeholder',
    contactAddress: 'Global B2B Operations Hub',
    contactAddressLabel: 'Address Placeholder',
    copyrightText: 'DemandFlow Media. All rights reserved.',
    legalLinks: [
      { id: 'fl-1', label: 'Privacy Policy', href: '/privacy-policy' },
      { id: 'fl-2', label: 'Terms & Conditions', href: '/terms' },
    ],
  };
}

function createInitialCareerPositions(): CmsCareerPosition[] {
  return SAMPLE_JOB_OPENINGS.map((job) => ({
    id: job.id,
    title: job.title,
    department: job.department,
    employmentType: job.employmentType,
    location: job.location,
    experience: job.experience,
    shortDescription: job.shortDescription,
    responsibilities: [...job.responsibilities],
    qualifications: [...job.qualifications],
    status: 'open',
    isSampleVacancy: job.isSampleVacancy,
    updatedAt: '2026-12-01T09:00:00.000Z',
  }));
}

function createInitialState(): CmsStoreState {
  const categories = createInitialCategories();
  const authors = createInitialAuthors();
  const media = createInitialMedia();
  const blogs = createInitialBlogs(categories, authors);

  return {
    blogs,
    categories,
    authors,
    media,
    navbar: getDefaultNavbarConfig(),
    footer: getDefaultFooterConfig(),
    inboundLeads: [
      {
        id: 'lead-seed-01',
        referenceCode: 'DF-ENQ-20261215-8A2C1F',
        fullName: 'Elena Vance',
        businessEmail: 'elena.vance@cloudscale.example',
        phone: '+1 (415) 555-0192',
        companyName: 'CloudScale Enterprise',
        country: 'United States',
        serviceInterestedIn: 'Account-Based Marketing',
        monthlyBudget: '$15,000 – $35,000 / month',
        referralSource: 'LinkedIn',
        message:
          'Looking to target buying committees across 250 enterprise fintech accounts in Q1.',
        status: 'qualified',
        notes: 'Discovery call booked with VP Demand Gen.',
        submittedAt: '2026-12-15T14:20:00.000Z',
      },
      {
        id: 'lead-seed-02',
        referenceCode: 'DF-ENQ-20261217-4B9E3D',
        fullName: 'Marcus Chen',
        businessEmail: 'm.chen@veritasops.example',
        phone: '+44 20 7946 0921',
        companyName: 'VeritasOps Ltd',
        country: 'United Kingdom',
        serviceInterestedIn: 'B2B Lead Generation',
        monthlyBudget: '$8,000 – $15,000 / month',
        referralSource: 'Organic Search',
        message:
          'Need verified EMEA RevOps and CISO decision-maker pipeline with IQA context.',
        status: 'new',
        notes: '',
        submittedAt: '2026-12-17T09:45:00.000Z',
      },
    ],
    careerPositions: createInitialCareerPositions(),
    careerApplications: [
      {
        id: 'app-seed-01',
        referenceCode: 'DF-APP-20261216-9C1A7E',
        fullName: 'Priya Nair',
        email: 'priya.nair@example.com',
        phone: '+91 98201 44510',
        position: 'Full-Stack TypeScript Engineer [Sample Role]',
        department: 'Software Development',
        totalExperience: '4 years',
        currentLocation: 'Hybrid',
        linkedinUrl: 'https://www.linkedin.com/in/priya-nair-example',
        message:
          'Built multi-tenant Next.js App Router dashboards and PostgreSQL analytics APIs.',
        resumeFileName: 'priya-nair-resume.pdf',
        status: 'screening',
        submittedAt: '2026-12-16T11:10:00.000Z',
      },
    ],
  };
}

export function readCmsStore(): CmsStoreState {
  const filePath = getStoreFilePath();
  if (!fs.existsSync(filePath)) {
    const initial = createInitialState();
    writeCmsStore(initial);
    return initial;
  }

  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CmsStoreState>;
    const defaults = createInitialState();
    return {
      blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
      categories: Array.isArray(parsed.categories)
        ? parsed.categories
        : defaults.categories,
      authors: Array.isArray(parsed.authors) ? parsed.authors : defaults.authors,
      media: Array.isArray(parsed.media) ? parsed.media : defaults.media,
      navbar: parsed.navbar ?? defaults.navbar,
      footer: parsed.footer ?? defaults.footer,
      inboundLeads: Array.isArray(parsed.inboundLeads)
        ? parsed.inboundLeads
        : defaults.inboundLeads,
      careerPositions: Array.isArray(parsed.careerPositions)
        ? parsed.careerPositions
        : defaults.careerPositions,
      careerApplications: Array.isArray(parsed.careerApplications)
        ? parsed.careerApplications
        : defaults.careerApplications,
    };
  } catch {
    const fallback = createInitialState();
    writeCmsStore(fallback);
    return fallback;
  }
}

export function writeCmsStore(state: CmsStoreState): void {
  const filePath = getStoreFilePath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(state, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

export function isBlogPostLive(post: CmsBlogPost, nowMs = Date.now()): boolean {
  if (post.status === 'published') return true;
  if (post.status === 'scheduled') {
    const target = post.scheduledFor ?? post.publishedAt;
    const targetMs = new Date(target).getTime();
    return !Number.isNaN(targetMs) && targetMs <= nowMs;
  }
  return false;
}

export function toPublicBlogArticle(post: CmsBlogPost): BlogArticle {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.categoryName as BlogArticle['category'],
    author: {
      name: post.authorName,
      role: post.authorRole,
    },
    publishedAt: post.publishedAt,
    publishedLabel: post.publishedLabel || formatPublishedLabel(post.publishedAt),
    readingTimeMinutes: post.readingTimeMinutes,
    featured: post.featured,
    isSampleContent: post.isSampleContent,
    image: {
      id: `blog-cover-${post.id}`,
      src: post.coverImage || '/images/blog/cover-01-iqa-signals.jpg',
      alt: post.coverAlt || post.title,
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: post.tags,
    sections:
      post.sections.length > 0
        ? post.sections
        : [{ heading: 'Overview', paragraphs: [post.excerpt] }],
  };
}

export function getPublishedBlogArticlesFromStore(): {
  articles: BlogArticle[];
  categories: string[];
} {
  const store = readCmsStore();
  const nowMs = Date.now();
  const livePosts = store.blogs
    .filter((post) => isBlogPostLive(post, nowMs))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(toPublicBlogArticle);

  const categories = store.categories.map((c) => c.name);
  return { articles: livePosts, categories };
}

export function getCmsArticleBySlug(slug: string): BlogArticle | undefined {
  const store = readCmsStore();
  const nowMs = Date.now();
  const found = store.blogs.find(
    (post) => post.slug === slug && isBlogPostLive(post, nowMs),
  );
  return found ? toPublicBlogArticle(found) : undefined;
}
