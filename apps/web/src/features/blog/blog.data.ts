import type { AssetDescriptor } from '@/types/common';

export const BLOG_CATEGORIES = [
  'B2B Marketing',
  'Demand Generation',
  'Lead Generation',
  'Account-Based Marketing',
  'Email Marketing',
  'Content Marketing',
  'SaaS & Technology',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  publishedLabel: string;
  readingTimeMinutes: number;
  featured: boolean;
  isSampleContent: boolean;
  image: AssetDescriptor;
  tags: string[];
  sections: BlogArticleSection[];
}

/**
 * Editorial catalog for DemandFlow Media sorted newest-first.
 * Update or swap entries with live CMS/PostgreSQL content when approved.
 */
export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    id: 'art-01',
    slug: 'building-predictable-b2b-demand-engines-for-enterprise-saas',
    title: 'Moving Beyond Form Fills: How to Identify Intent-Qualified Accounts (IQAs)',
    excerpt:
      'Why buyers who visit pricing pages, compare vendors, and expand technical teams convert faster than static content downloads — and how IQA scoring works.',
    category: 'Demand Generation',
    author: {
      name: 'DemandFlow Editorial Team',
      role: 'Demand Architecture Desk',
    },
    publishedAt: '2026-12-08',
    publishedLabel: 'Dec 8, 2026',
    readingTimeMinutes: 7,
    featured: true,
    isSampleContent: true,
    image: {
      id: 'blog-featured-demand',
      src: '/images/blog/cover-01-iqa-signals.jpg',
      alt: 'Intent-Qualified Account signal radar converging into B2B pipeline architecture',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['IQAs', 'Intent Signals', 'Pipeline Velocity'],
    sections: [
      {
        heading: 'Why Traditional MQL Counting Misses Active Buyers',
        paragraphs: [
          'By the time an enterprise buyer fills out a demo form, internal evaluation is frequently half complete. Counting isolated asset downloads as sales-ready leads floods SDR queues while truly in-market accounts go unnoticed.',
          'Intent-Qualified Accounts (IQAs) invert that model by monitoring buying signals across the whole account — pricing research, competitor comparisons, hiring surges, and technology changes — before reaching out.',
        ],
      },
      {
        heading: 'Combining Signal Fit With ICP and Buying Committees',
        paragraphs: [
          'A single intent spike is noise until it passes Ideal Customer Profile validation. Every IQA must align on company size, vertical, tech stack, and active buying-committee roles before entering sales workflows.',
        ],
      },
    ],
  },
  {
    id: 'art-02',
    slug: 'account-based-marketing-framework-for-multi-stakeholder-deals',
    title: 'Buying Group Marketing + Programmatic ABM Across 100 to 1,000 Accounts',
    excerpt:
      'How mapping economic buyers, technical evaluators, champions, and blockers turns account-level lists into full-committee programmatic coverage without adding SDR headcount.',
    category: 'Account-Based Marketing',
    author: {
      name: 'DemandFlow Strategy Desk',
      role: 'ABM Architecture Team',
    },
    publishedAt: '2026-12-02',
    publishedLabel: 'Dec 2, 2026',
    readingTimeMinutes: 6,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-abm-network',
      src: '/images/blog/cover-02-buying-group-abm.jpg',
      alt: 'Connected buying group nodes around an enterprise account core',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['Buying Groups', 'Programmatic ABM', 'Multi-Stakeholder'],
    sections: [
      {
        heading: 'Single-Contact Targeting Stalls Enterprise Deals',
        paragraphs: [
          'Enterprise purchases typically involve six to ten stakeholders spanning finance, security, operations, and end-user leadership. Engaging only one contact on an account list leaves the rest of the committee uninformed.',
          'Buying Group Marketing ensures each stakeholder sees messaging shaped for their operational risk and ROI priorities.',
        ],
      },
      {
        heading: 'Scaling Role-Specific Reach Programmatically',
        paragraphs: [
          'Pairing role classification with programmatic display, LinkedIn, retargeting, and native channels lets revenue teams warm 100 to 1,000 target accounts in parallel without expanding manual SDR prospecting.',
        ],
      },
    ],
  },
  {
    id: 'art-03',
    slug: 'quality-gates-for-b2b-lead-generation-and-icp-validation',
    title: 'Multi-Pass Buying Group Enrichment vs. Rented B2B Contact Lists',
    excerpt:
      'Why first-party verification of direct dials, role classification, and signal context outperforms third-party aggregator data in enterprise sales conversations.',
    category: 'Lead Generation',
    author: {
      name: 'DemandFlow Operations Team',
      role: 'Data Governance Group',
    },
    publishedAt: '2026-11-24',
    publishedLabel: 'Nov 24, 2026',
    readingTimeMinutes: 5,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-saas-pipeline-1',
      src: '/images/blog/cover-03-data-enrichment.jpg',
      alt: 'Multi-pass prospect data verification layers producing verified contacts',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['First-Party Data', 'ICP Validation', 'Direct Dial'],
    sections: [
      {
        heading: 'The Cost of Unverified Aggregator Lists',
        paragraphs: [
          'Bounced emails, outdated job titles, and misclassified seniority drain SDR capacity and damage domain reputation. Static spreadsheets degrade months before they are retired.',
          'Multi-pass direct-dial and email verification built on first-party infrastructure ensures every prospect handed to sales has working contact details and an explicit committee role.',
        ],
      },
    ],
  },
  {
    id: 'art-04',
    slug: 'b2b-email-marketing-sequences-built-for-executive-engagement',
    title: 'Signal-Based Outbound: Timing Executive Outreach Around Real Triggers',
    excerpt:
      'Replacing generic batch sequences with role-specific email, phone, and LinkedIn outreach triggered by funding, hiring, and tech stack shifts.',
    category: 'Email Marketing',
    author: {
      name: 'DemandFlow Lifecycle Lab',
      role: 'Outbound Strategy Desk',
    },
    publishedAt: '2026-11-16',
    publishedLabel: 'Nov 16, 2026',
    readingTimeMinutes: 5,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-email-engagement',
      src: '/images/blog/cover-04-signal-outbound.jpg',
      alt: 'Signal-triggered executive outreach waves and notification layers',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['Signal Outbound', 'Executive Meetings', 'Role Messaging'],
    sections: [
      {
        heading: 'Context Beats Cadence Volume Every Time',
        paragraphs: [
          'A generic 12-step sequence sent to a cold list signals guesswork. When layered signals — such as a new VP hire combined with active competitor research — converge inside an ICP account, outreach starts with relevance.',
          'Connecting each message directly to the trigger behind the account lifts reply rates and sets productive executive conversations.',
        ],
      },
    ],
  },
  {
    id: 'art-05',
    slug: 'scaling-content-marketing-and-syndication-for-pipeline-impact',
    title: 'Capturing Product-Qualified Leads (PQLs) Alongside Intent Data',
    excerpt:
      'Connecting activation milestones, team invites, and premium trial usage with buyer-committee intent so sales focuses on ready-to-expand accounts.',
    category: 'Content Marketing',
    author: {
      name: 'DemandFlow Editorial Team',
      role: 'Product-Led Demand Desk',
    },
    publishedAt: '2026-11-08',
    publishedLabel: 'Nov 8, 2026',
    readingTimeMinutes: 6,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-content-dist',
      src: '/images/blog/cover-05-pql-capture.jpg',
      alt: 'Product-Qualified Lead telemetry panels rising alongside intent waves',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['PQL Capture', 'Product Usage', 'Account Expansion'],
    sections: [
      {
        heading: 'Turning Product Usage Into Pipeline Intelligence',
        paragraphs: [
          'For SaaS and product-led organizations, behavioral milestones inside the product — inviting teammates, configuring integrations, or testing enterprise controls — reveal commercial urgency far better than asset downloads alone.',
          'Routing usage telemetry alongside buying-group context equips account executives with concrete talking points from day one.',
        ],
      },
    ],
  },
  {
    id: 'art-06',
    slug: 'aligning-b2b-marketing-and-revenue-operations-metrics',
    title: 'SAL Handoff & Pipeline Velocity: Shared KPIs Between Marketing and Sales',
    excerpt:
      'How agreeing on Sales Accepted Lead (SAL) criteria up front eliminates MQL-to-SQL black holes and focuses both teams on revenue velocity.',
    category: 'B2B Marketing',
    author: {
      name: 'DemandFlow Insights',
      role: 'RevOps Advisory Desk',
    },
    publishedAt: '2026-10-28',
    publishedLabel: 'Oct 28, 2026',
    readingTimeMinutes: 6,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-demand-align',
      src: '/images/blog/cover-06-sal-velocity.jpg',
      alt: 'Marketing and sales platforms bridged by luminous kinetic data arcs',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['SAL Criteria', 'RevOps', 'Pipeline Velocity'],
    sections: [
      {
        heading: 'Replacing Vanity Opens With SAL Acceptance Rates',
        paragraphs: [
          'Debates over lead quality persist whenever marketing reports clicks and MQL counts while sales measures accepted opportunities. Agreeing on explicit SAL criteria before launch creates mutual accountability.',
          'Every IQA and PQL delivered through native CRM routing arrives with full signal history, eliminating manual spreadsheets and dropped follow-ups.',
        ],
      },
    ],
  },
  {
    id: 'art-07',
    slug: 'saas-go-to-market-playbooks-for-new-vertical-expansion',
    title: 'SaaS Vertical Expansion Powered by Tech-Stack and Hiring Signals',
    excerpt:
      'Using live technographic changes and departmental hiring surges across 105+ countries to prioritize high-propensity enterprise markets.',
    category: 'SaaS & Technology',
    author: {
      name: 'DemandFlow GTM Research',
      role: 'Global Market Intelligence',
    },
    publishedAt: '2026-10-19',
    publishedLabel: 'Oct 19, 2026',
    readingTimeMinutes: 8,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-saas-gtm',
      src: '/images/blog/cover-07-saas-expansion.jpg',
      alt: 'Global SaaS vertical expansion across translucent orbital market rings',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['SaaS GTM', 'Technographics', 'Global Coverage'],
    sections: [
      {
        heading: 'Validating Vertical Demand Before Expanding Headcount',
        paragraphs: [
          'Entering new regions or regulated industries carries high acquisition cost when guided by broad demographic assumptions. Tracking verified buying signals lets SaaS teams focus on accounts actively modernizing adjacent tools.',
        ],
      },
    ],
  },
  {
    id: 'art-08',
    slug: 'intent-signals-in-b2b-demand-generation-campaigns',
    title: 'Layered Intent vs. Single-Signal Noise in B2B Demand Programs',
    excerpt:
      'Why a funding round or lone article click is rarely enough — and how recency, velocity, and ICP fit turn raw signals into qualified opportunities.',
    category: 'Demand Generation',
    author: {
      name: 'DemandFlow Data Team',
      role: 'Signal Science Group',
    },
    publishedAt: '2026-10-09',
    publishedLabel: 'Oct 9, 2026',
    readingTimeMinutes: 5,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-intent-abm',
      src: '/images/blog/cover-08-layered-intent.jpg',
      alt: 'Optical glass lens focusing scattered signals into high-confidence intent',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['Signal Layering', 'IQA Scoring', 'ICP Fit'],
    sections: [
      {
        heading: 'Scoring Recency, Velocity, and Multi-Role Depth',
        paragraphs: [
          'True buying readiness appears when multiple signals cluster inside the same window across finance, technical, and operational stakeholders. Scoring recency and signal velocity separates active projects from casual browsing.',
        ],
      },
    ],
  },
  {
    id: 'art-09',
    slug: 'first-party-data-capture-strategies-for-b2b-marketing',
    title: 'First-Party Data Architecture & Native CRM Delivery Standards',
    excerpt:
      'Structuring compliant, auditable buying-committee data pipelines that sync directly into Salesforce, HubSpot, and enterprise revenue workflows.',
    category: 'B2B Marketing',
    author: {
      name: 'DemandFlow Editorial Team',
      role: 'Infrastructure & Compliance',
    },
    publishedAt: '2026-09-29',
    publishedLabel: 'Sep 29, 2026',
    readingTimeMinutes: 6,
    featured: false,
    isSampleContent: true,
    image: {
      id: 'blog-first-party',
      src: '/images/blog/cover-09-crm-architecture.jpg',
      alt: 'First-party data vault streaming structured records into CRM pipelines',
      width: 960,
      height: 540,
      mimeType: 'image/jpeg',
    },
    tags: ['CRM Routing', 'First-Party Data', 'Data Accuracy'],
    sections: [
      {
        heading: 'Zero Manual Handoffs Between Data and Sales',
        paragraphs: [
          'Clean CRM taxonomy, field mapping, and opt-in verification ensure sales teams trust every qualified opportunity that enters Salesforce or HubSpot without manual spreadsheet scrubbing.',
        ],
      },
    ],
  },
] as const;

export function getFeaturedArticle(): BlogArticle {
  const featured = BLOG_ARTICLES.find((article) => article.featured);
  return featured ?? (BLOG_ARTICLES[0] as BlogArticle);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
