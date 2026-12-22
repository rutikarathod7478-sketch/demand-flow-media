import type { AssetDescriptor } from '@/types/common';

export const BLOG_CATEGORIES = [
  'Buyer behavior',
  'Search and visibility',
  'Account strategy',
  'Content and trust',
  'Outbound',
  'Signals and data',
  'Pipeline strategy',
  'Email',
  'Data and compliance',
  'Sales alignment',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const BLOG_FILTER_CATEGORIES = [
  'B2B Marketing',
  'Demand Generation',
  'Lead Generation',
  'Account-Based Marketing',
  'Email Marketing',
  'Content Marketing',
  'SaaS & Technology',
  'Buyer behavior',
  'Search and visibility',
  'Account strategy',
] as const;

export type BlogFilterCategory = (typeof BLOG_FILTER_CATEGORIES)[number];

export const BLOG_FILTER_CATEGORY_MAP: Record<
  BlogFilterCategory,
  readonly BlogCategory[]
> = {
  'B2B Marketing': [
    'Buyer behavior',
    'Search and visibility',
    'Content and trust',
    'Pipeline strategy',
  ],
  'Demand Generation': [
    'Pipeline strategy',
    'Signals and data',
    'Data and compliance',
    'Buyer behavior',
  ],
  'Lead Generation': ['Outbound', 'Signals and data', 'Sales alignment'],
  'Account-Based Marketing': ['Account strategy', 'Pipeline strategy'],
  'Email Marketing': ['Email', 'Outbound'],
  'Content Marketing': ['Content and trust', 'Search and visibility'],
  'SaaS & Technology': ['Buyer behavior', 'Signals and data', 'Sales alignment'],
  'Buyer behavior': ['Buyer behavior'],
  'Search and visibility': ['Search and visibility'],
  'Account strategy': ['Account strategy'],
};

export interface BlogArticleFaq {
  question: string;
  answer: string;
}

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
  takeaways?: readonly string[];
  faqItems?: readonly BlogArticleFaq[];
}

const SERIES_AUTHOR = {
  name: 'DemandFlow Media Team',
  role: '2027 Research Series',
} as const;

function cover(id: string, src: string, alt: string): AssetDescriptor {
  return { id, src, alt, width: 960, height: 540, mimeType: 'image/jpeg' };
}

/**
 * Editorial catalog for DemandFlow Media sorted newest-first.
 * The 2027 series articles are being expanded section-by-section.
 */
export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    id: 'art-2027-01',
    slug: 'ai-agents-b2b-buyers-2027',
    title: "When the Buyer's AI Shows Up First: Marketing to Agents and Humans in 2027",
    excerpt:
      'Forrester expects AI agents to play a role in most B2B purchases by 2027. Here is how demand teams can prepare for buyers who send an agent first.',
    category: 'Buyer behavior',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-23',
    publishedLabel: 'Dec 23, 2026',
    readingTimeMinutes: 7,
    featured: true,
    isSampleContent: false,
    image: cover(
      'blog-2027-ai-agents',
      '/images/blog/cover-08-layered-intent.jpg',
      'AI assistant summarizing vendor comparisons for a B2B buying committee',
    ),
    tags: ['AI Agents', 'Buyer Behavior', 'B2B Buying Journey'],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Your next prospect may never open your email. Before a VP of HR Technology or a Director of Finance Systems speaks with anyone on your team, an assistant may already have read your pricing page, compared you with four rivals and written a one-page summary for the buying committee.',
          "That is no longer a thought experiment. Forrester's 2027 predictions say agentic buying will play a role in 75% of B2B purchases, with AI agents moving beyond isolated automation and becoming a measurable part of procurement. Forrester's 2026 buyer survey found that 82% of buyers said their purchase included some AI functionality, and its wider buying research found that 94% of business buyers use AI somewhere in the process. Gartner's Predicts 2027 research reaches a similar conclusion: AI-informed buyers are reshaping technology purchasing and buying committees, so demand generation leaders need to change how their teams work.",
          'This post explains what that means in practice for demand generation and lead generation teams at enterprise and SMB software companies, and what to change before your 2027 plan is locked.',
        ],
      },
      {
        heading: 'Why this shift is different',
        paragraphs: [
          'Every few years the B2B buying journey changes. Search engines moved research online. Review sites moved comparison out of the sales call. Each shift took some control away from sellers, but a person was still the one reading the page.',
          'This shift adds a reader that is not a person. An AI assistant can read dozens of pages in seconds, strip out the adjectives and return a short summary. It can compare claims across sources and flag the ones that do not match. Forrester describes buyers as becoming less visible, more informed and more reliant on AI tools and wider buying networks. The practical result is that more of the decision is made before your team sees a single name.',
          'That changes how demand teams should be judged. Form fills, webinar registrations and gated downloads capture the moments when a person chose to identify themselves. They say little about the research that happened before and around those moments.',
        ],
      },
      {
        heading: 'What an agent actually reads',
        paragraphs: [
          'An agent has no patience for a hero video or a slogan. It looks for facts it can summarize and cite. For a software provider, that usually means four things.',
          'What the product does. Plain descriptions of capabilities and who they are for, written in the words buyers use.',
          'How it is priced. Even a pricing model or a range helps. A page that only says contact us gives an agent nothing to report.',
          'How it fits. Integrations, deployment time, security standards and data handling.',
          'What customers say. Reviews, case studies and third-party mentions that can be checked.',
          "If those answers are missing, vague or buried in a PDF, the agent fills the gap with whatever it finds elsewhere. That might be an outdated review, a competitor's comparison page or a forum thread. You do not control that summary, but you do control how much good material it has to work with.",
        ],
      },
      {
        heading: 'Agents leave signals too',
        paragraphs: [
          'The same behavior creates a new kind of signal. When an unfamiliar visitor requests pricing details, integration documentation or a comparison page, that is first-party intent, even though no one filled out a form. Some martech commentators have argued that agent traffic should feed account scoring the same way human visits do. We agree, with one caution: treat an agent visit as a clue about the account behind it, not as proof that the account is ready to buy.',
          'This is why we define Intent-Qualified Accounts (IQA) beyond traditional form fills by combining signals with fit and buying group activity, not just a single visit.',
        ],
      },
      {
        heading: 'What stays the same: humans make the call',
        paragraphs: [
          "Agentic buying does not remove people from the decision. Gartner's 2026 survey of 645 B2B buyers found that 67% prefer a rep-free experience overall, yet 69% prefer to validate AI-generated insights with a sales rep at key moments. Forrester's own 2027 research title says the same thing: AI takes over business buying, but humans retain control.",
          'The agent builds the shortlist and drafts the comparison. A person still decides who earns the meeting, who gets the pilot and who signs. Your job is to be on the shortlist first and then be worth talking to when a human steps in.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical mid-sized HRMS provider selling to manufacturers. A VP of People Operations at a target account asks an AI assistant for HRMS options that handle shift scheduling and multi-state payroll. The assistant returns four vendors and a short comparison.',
          'Vendor A has clear pages on scheduling, payroll coverage by state and integration with common accounting systems. Vendor B has a strong brand but keeps pricing and payroll details behind a form. Vendor C has detailed pages, but third-party reviews describe an older version of the product. The assistant ranks A first, mentions C with caveats and barely describes B.',
          "Nothing in this story required an ad click or a form fill. The shortlist was formed from public information. Vendor B's marketing team would see no lost lead, only a slow quarter and no obvious reason why.",
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Publish plain answers. Put pricing logic, integrations, security details and your ideal customer profile on pages anyone can read, in short sections with clear headings.',
          'Treat unknown visitors as account signals. Track repeat visits to pricing, integration and comparison pages at the account level, even with no name attached.',
          'Keep claims checkable. Every number on your site should point to evidence a buyer or an AI tool can confirm.',
          'Write for two readers. Draft each key page once for a committee member and once for an assistant that will summarize it.',
          'Brief sales on research-heavy accounts. When an account has done a lot of self-directed research, the first call should add judgment, not repeat information.',
          'Protect human capacity. Forrester warns that companies risk cutting marketing capacity based on AI productivity gains that do not fully materialize. Use AI to speed up work, not to remove the people who judge it.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Do we need a separate website for AI agents? No. One clear site works for both readers. Use descriptive page titles, short sections with plain headings and structured data where it fits, and put key facts in text, not only in images or PDFs.',
          'Will agents replace our demand generation team? No, but the work shifts. Gartner advises sales organizations to redesign roles around AI-augmented workflows so people can focus on judgment and on helping buyers move forward. The same logic applies to marketing: automate research and drafting, keep people on strategy and quality.',
          'How do we know whether agents are visiting our site? Check your analytics and server logs for known AI crawler and assistant user agents, and look for repeat requests to pricing, documentation and comparison pages from unfamiliar sources. Treat the data as directional, because detection methods are still maturing.',
          'Want to know which of your target accounts are researching your category right now? Talk to Our Sales Team at sales@demandflowmedia.com.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Forrester, Predictions 2027: AI Takes Over Business Buying, But Humans Retain Control; Forrester, Predictions 2027: B2B Go-To-Market Teams Must Adapt As AI Shifts Control To Buyers; Gartner, Predicts 2027: Pervasive AI-Informed Buyers Accelerate a Redesign of Demand Generation (November 2026); Gartner press release, May 20, 2026.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-02',
    slug: 'b2b-answer-engine-optimization-shortlist',
    title:
      'The Shortlist Is Written Before the First Click: AEO and GEO for B2B Demand Teams',
    excerpt:
      'AI answers now shape the B2B vendor shortlist. Learn what answer engine optimization means for demand teams and how to appear in the answers buyers read.',
    category: 'Search and visibility',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-21',
    publishedLabel: 'Dec 21, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-aeo',
      '/images/blog/cover-04-signal-outbound.jpg',
      'AI answer engine assembling a shortlist of B2B software vendors',
    ),
    tags: ['AEO', 'GEO', 'AI Search', 'Shortlist'],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          "Most B2B deals are won or lost before anyone fills out a form. 6sense's 2025 Buyer Experience Report found that 95% of winning vendors were already on the buyer's shortlist when the buying process began, and that shortlists often hold about five names. The same research describes buying cycles that run for months, but a shortlist that forms almost immediately.",
          "In 2027, the first draft of that shortlist is increasingly written by an AI assistant. G2 reported that 51% of B2B software buyers begin their buying process in an AI chatbot. Similarweb's 2026 Generative AI Brand Visibility Index found that AI tools were used more than traditional search at the discovery stage, 35% versus 13.6%. Forrester found that 94% of business buyers use or plan to use AI answer engines, yet only 13% trust the recommendations they get.",
          'That last gap is your opening. Buyers use the answer as a starting point, then look for proof. If your name is not in the answer, you never get the chance to provide it.',
        ],
      },
      {
        heading: 'What AEO and GEO mean',
        paragraphs: [
          'Answer engine optimization (AEO), also called generative engine optimization (GEO), is the work of making your brand easy to find, summarize and cite in AI-generated answers. The two terms are used interchangeably in most conversations. Both sit on top of classic SEO. Clear structure, accurate facts and trusted mentions on other sites help in search results and in AI answers alike.',
          'The difference is the output. A search engine returns ten links and lets the buyer choose. An answer engine returns a single written response and may name only a handful of vendors. Being the seventh link on page one was bad. Not being named at all is worse.',
        ],
      },
      {
        heading: 'What AI answers tend to reward',
        paragraphs: [
          'No one outside the model providers knows exactly how answers are chosen, and the systems change often. Across the guidance and studies we reviewed, a few patterns come up repeatedly.',
          'Clear category language. Say plainly what you are and who you serve, in the words buyers actually type. Creative labels confuse models and people.',
          'Specifics over slogans. Pricing models, integrations, deployment time, security standards and customer types give an answer something to quote.',
          'Third-party proof. Reviews, analyst mentions, partner pages and customer stories on sites you do not control carry extra weight.',
          'Consistency. The same facts on your site, your profiles and your press pages. Conflicts lead to hedged or wrong answers.',
          'Structure. Short sections, descriptive headings, comparison tables and FAQs are easier to summarize than long, unbroken text.',
        ],
      },
      {
        heading: 'SEO and AEO are partners, not rivals',
        paragraphs: [
          'A common mistake is to treat AEO as a replacement for SEO. The evidence points the other way. Industry coverage of the answer economy argues that AEO now sits alongside SEO as a core visibility practice, with structured content, pricing clarity and third-party authority signals doing the heavy lifting in both. If your technical SEO is broken, fix that first. If your content is thin, adding more thin content will not help.',
        ],
      },
      {
        heading: 'How to measure it',
        paragraphs: [
          'The old metrics still matter, but you need new ones beside them. Start with a simple monthly check.',
          'Presence. Across a fixed list of buyer questions, how often are you named?',
          'Position. Are you named first, among several, or only as a caveat?',
          'Accuracy. Does the answer describe your product, pricing and customers correctly?',
          'Sources. Which pages and third-party sites do the answers cite?',
          'Results will vary week to week, so look at trends across many questions, not single answers.',
          'A practical way to run the check is to keep the question list stable. Pick 20 to 30 questions that reflect how buyers in your category actually ask, mixing broad ones such as which HRMS platforms suit a 500 person company with specific ones such as whether an ERP connects to warehouse scanners. Record the answers in a shared sheet with the date and the assistant used, then repeat each month. A stable list is what lets you tell a real change from random variation.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Imagine a hypothetical ERP provider that sells to distributors. The demand generation director builds a list of 25 questions a buyer might ask, such as which ERP systems handle multi-warehouse inventory or what implementation takes for a mid-sized distributor. She runs them across several assistants and records the results.',
          "The audit shows three things. The company appears on only a few of the questions. When it does appear, the description of its implementation timeline is out of date. And the sources cited are mostly two review sites and a competitor's comparison page, not the company's own pages.",
          'The fix is not a clever trick. The team updates the implementation page, adds a plain pricing model, publishes a comparison guide, asks recent customers for reviews and corrects its listings. Next month the same audit shows more mentions and fewer errors. The work is ordinary, but nobody was measuring it before.',
          "It also helps to separate what you control from what you influence. You control your own pages, listings and structured facts. You influence reviews, analyst coverage and partner mentions. Teams that spend all their effort on the first group and none on the second often find that answers keep citing someone else's description of them. Assign an owner to each so the work does not fall between content, product marketing and customer teams.",
          'Remember who the answer is for. A buyer who reads your name in an AI answer is still a person with a problem. The page they land on should confirm the claim quickly, show proof and make it easy to start a conversation.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Test the questions buyers ask. Ask several AI assistants for the best ERP or HRMS options for a mid-sized company and record who appears and what is said about you.',
          'Fix gaps in order. Start with pricing, integration and comparison pages, then category pages, then supporting content.',
          'Build outside proof. Encourage reviews from real customers, keep partner listings current and respond to analyst requests.',
          'Pair visibility with outreach. Appearing on the shortlist earns consideration. Accounts in market still need a person to reach the whole buying group.',
          'Review monthly. Treat this as a standing check, not a one-time project.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Is AEO the same as GEO? In most business conversations, yes. Both describe improving how often your brand is mentioned and described accurately in AI-generated answers. Some practitioners draw fine distinctions, but the work is largely the same.',
          'Does traditional SEO still matter? Yes. Search remains a major source of discovery, and many AI answers draw on the same pages that rank well in search. Treat SEO as the foundation and AEO as an extension.',
          'How long until we see results? It depends on your starting point and category. Fixing errors and filling gaps can show up within weeks. Building outside proof takes longer. No one can promise a specific placement, so be wary of anyone who does.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          '6sense, 2025 Buyer Experience Report; G2, The Answer Economy report; Similarweb, 2026 Generative AI Brand Visibility Index; Forrester, Predictions 2027 (December 2026); Demand Gen Report, The Answer Economy.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-03',
    slug: 'buying-group-marketing-2027',
    title: 'Thirteen People in the Room: Why Single-Contact Lead Models Break in 2027',
    excerpt:
      'Forrester finds 13 internal stakeholders and nine outside influencers in a typical B2B purchase. See why one-contact lead models fail and what to do instead.',
    category: 'Account strategy',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-17',
    publishedLabel: 'Dec 17, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-buying-group',
      '/images/blog/cover-02-buying-group-abm.jpg',
      'Thirteen stakeholders mapped around a single enterprise account',
    ),
    tags: ['Buying Groups', 'ABM', 'Stakeholder Mapping'],
    takeaways: [
      'A typical B2B purchase now involves ~13 internal stakeholders and 9 external influencers (Forrester 2026).',
      'AI-feature purchases roughly double the buying group — committee coverage is no longer optional.',
      'Map buying groups by role (economic buyer, champion, evaluator, blocker, procurement) and track engagement per role, not per lead.',
      'Single-contact lead models systematically miss the people who actually decide.',
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Think about the last enterprise software deal you lost. Who was the name on your lead record? Probably the person who downloaded something. Who made the decision? Probably someone you never spoke with.',
          "Forrester's State of Business Buying 2026 puts numbers on it. A typical purchase is influenced by 13 internal stakeholders and nine external participants. When the purchase includes generative AI features, the buying group doubles in size, to 14 people from seven. Procurement is a decision maker in 53% of buying cycles and engages from the start, and the C-suite is named as a decision maker in a majority of them. Gartner's longer-running guidance puts a complex solution purchase at six to ten decision makers.",
          'Numbers differ by study and by deal size, but the direction is the same. Buying is a group activity, and the group keeps getting bigger.',
        ],
      },
      {
        heading: 'Why the Lead Model Breaks Down',
        paragraphs: [
          "The MQL-era model assumed a linear handoff: marketing generates interest, sales works the interested person, that person champions the deal internally. Three things broke that assumption. First, buyers self-educate as a group — the research happens in shared channels (Slack, email threads, AI summaries) before any individual raises a hand. Second, the person who engages is rarely the person who decides; Forrester's data shows influence is distributed across a dozen-plus roles. Third, procurement and security now engage early — Forrester found procurement is a decision maker in 53% of cycles and engages from the start.",
          'The result is familiar to every sales leader: a "lead" that converts into a deal you never saw coming, or a deal that dies in committee because you only ever built a relationship with one member of it. Single-contact models don\'t just miss opportunities — they produce pipeline that looks healthy on the dashboard and evaporates in forecast.',
        ],
      },
      {
        heading: 'Mapping the Buying Group by Role, Not by Name',
        paragraphs: [
          'Start with roles, then names. A typical enterprise buying group includes an economic buyer (owns the budget and final sign-off), a champion (internal advocate who sells for you), technical evaluators (validate fit, security and integration), end users or department leads (judge daily usability), a blocker or skeptic (risk, status quo or competing priority), and procurement/legal (terms, risk, process). External participants — analysts, peers, integrators — shape the decision without ever appearing on your contact list.',
          'For each target account, map which of these roles exist, who fills them, and what evidence each role needs to say yes. The champion needs internal ammo; the evaluator needs technical proof; procurement needs clean terms and references. One generic nurture track cannot serve all of them.',
          'This is where account-based coverage earns its cost. Reaching all relevant roles across 50-200 target accounts is not scalable with manual outreach — it requires programmatic coordination: role-specific messaging, sequenced touches and engagement tracking at the account level.',
        ],
      },
      {
        heading: 'What Buying-Group Coverage Looks Like in Practice',
        paragraphs: [
          'Coverage means every relevant role has received something relevant before sales engages. In practice: the economic buyer sees business-outcome content and peer proof; the evaluator gets technical documentation, security answers and integration specifics; the champion receives internal-facing assets they can forward (one-pagers, business cases, recorded demos); procurement gets standard terms, security documentation and references early rather than late.',
          'Sequencing matters more than volume. A buying group moves together — when the evaluator goes quiet, the champion stalls. Track engagement by role so you can see committee health: is the whole group warming, or just one person? Accounts where three roles engage in the same window are qualitatively different from accounts where one person downloads everything.',
          'Sales handoffs change accordingly. Instead of "here\'s a lead who filled a form," the rep receives a committee map: who engaged, with what, in what order, and which role is still dark. That is the difference between a cold call and a prepared first meeting.',
        ],
      },
      {
        heading: 'How to Build the Motion Without Adding Headcount',
        paragraphs: [
          "The constraint is always coverage: too many accounts, too many roles, too few humans. The answer is programmatic, not manual. Define your target account list (typically 100-1,000 for mid-market programs), enrich it to role level — who are the likely economic buyers, evaluators and champions by title and function — and orchestrate touches across roles with content matched to each role's question.",
          'Intent signals tell you when to activate. An account showing evaluation behavior — pricing page research, competitor comparisons, hiring surges in relevant functions — moves from "nurture" to "active program" status. At that point, coverage across the committee accelerates: the champion gets the business case, the evaluator gets the security pack, the economic buyer gets the outcome story.',
          'Measure at the account level: accounts touched across N+ roles, committee engagement velocity, and pipeline created per account — not leads created per rep. When the metric is account coverage, the program scales without proportional headcount.',
        ],
      },
      {
        heading: 'Common Failure Modes',
        paragraphs: [
          'The most common mistake is role-blind personalization — swapping first names while sending every stakeholder the same asset. A VP of Finance and a staff engineer need different proof; treating the committee as one audience guarantees you resonate with no one.',
          'The second is waiting for a single champion to emerge. In committee purchases, the champion is often the person least able to carry the deal alone — they need air cover from marketing across the other roles. If you only arm the champion, you arm the person with the least authority.',
          'The third is measuring contacts instead of committees. "We reached 4,000 people" sounds impressive until you realize it was 4,000 people across 200 accounts with no role strategy — roughly 20 random touches per committee. Coverage quality beats contact quantity every time.',
        ],
      },
      {
        heading: 'How DemandFlow Media Runs Buying-Group Programs',
        paragraphs: [
          'Our Buying Group Marketing and Programmatic ABM service is built on exactly this model: account lists sized for real coverage, role-level enrichment, committee-aware sequencing and engagement tracked by role. We have served enterprise and SMB revenue teams since 2020, and the pattern we see repeatedly is that deals stall not for lack of interest but for lack of committee coverage — someone in the room was never equipped to say yes.',
          'If you want to see what your target-account committees look like and where the coverage gaps are, our team can map it with you.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-04',
    slug: 'b2b-proof-over-claims-2027',
    title: 'Prove It or Lose It: Buyers Are Checking Your Claims',
    excerpt:
      'Forrester predicts two-thirds of providers will lose deals because buyers cannot verify their claims. Here is how to build proof that buyers can check.',
    category: 'Content and trust',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-15',
    publishedLabel: 'Dec 15, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-proof',
      '/images/blog/cover-06-sal-velocity.jpg',
      'Buyer verifying vendor claims against reviews and evidence',
    ),
    tags: ['Social Proof', 'Case Studies', 'Buyer Trust', 'Content and trust'],
    faqItems: [
      {
        question: 'Can we use customer quotes without a name?',
        answer:
          'You can, but anonymous quotes carry far less weight. Ask for permission to name the company and the role. If a customer cannot be named, say what kind of company they are and what was measured.',
      },
      {
        question: 'What if we cannot yet prove a claim?',
        answer:
          'Say what you do know. Describe the approach, share early results with their limits, or start a measured pilot. Then update the claim when you have evidence.',
      },
      {
        question: 'Does this apply to claims on our own data and service quality?',
        answer:
          'Yes. Any figure, including data accuracy or delivery numbers, should state what it measures and how. Buyers and their tools will ask.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Every software website says it is faster, simpler and more secure. Buyers have stopped taking that at face value, and AI tools now let them check in minutes.',
          "Forrester's 2027 B2B predictions say two-thirds of providers will lose deals because buyers cannot verify what they say. The same research notes that AI gives buyers more ways to investigate providers and test their claims independently. Its State of Business Buying 2026 report describes a risk-averse climate in which buyers want proof, not promises, and in which trials have become important for reducing risk.",
          'For demand generation and lead generation leaders, this is a content problem and a pipeline problem. Claims you cannot support do not just fail to persuade. They can get you removed from a shortlist before you know a shortlist exists.',
        ],
      },
      {
        heading: 'What changed',
        paragraphs: [
          "Buyers have always been skeptical of vendor claims. What changed is the cost of checking. A buyer who once needed a week of calls to confirm a claim can now ask an assistant to compare your statement against reviews, filings, forums and your competitors' pages.",
          "Forrester's data points the same way on trust. While 94% of business buyers use or plan to use AI answer engines, only 13% trust AI recommendations on their own. Buyers use AI to find and compare, then look for outside validation. That makes your evidence, and where it lives, part of the buying process.",
          'Think about how this plays out in practice. A buyer in an evaluation asks an assistant to summarize the strengths and weaknesses of three vendors. The assistant draws on what it can find, not on what you wish it would find. Every unsupported adjective on your site becomes a weak signal, and every dated, sourced fact becomes something the answer can repeat.',
        ],
      },
      {
        heading: 'What counts as proof',
        paragraphs: [
          'A claim is checkable when a buyer can see five things.',
          'Who said it. A named customer, analyst or measurement source, not an anonymous voice.',
          'What exactly was measured. A defined metric, not a mood.',
          'When it happened. A date or period, so the buyer can judge relevance.',
          'How it was measured. A short method note.',
          'Where to confirm it. A link, a report or a reference a buyer can follow.',
          'Named customers with permission, dated results, method notes and independent reviews all pass. Round numbers with no source do not.',
        ],
      },
      {
        heading: 'Where marketing teams slip',
        paragraphs: [
          'Superlatives with no evidence. Words like leading and best invite a challenge you cannot answer.',
          'Case studies with no numbers. A story without a starting point and a result gives a buyer nothing to verify.',
          'Old statistics. A figure from three years ago reads as a red flag, especially to an AI tool that can find newer data.',
          'Mismatched claims. The website says one thing, the sales deck another and a review site a third.',
          'Hidden limits. Results that apply only to certain company sizes or setups, presented as universal.',
        ],
      },
      {
        heading: 'Build a claims register',
        paragraphs: [
          'The simplest fix is a shared document that lists every claim your company makes in public. For each claim, record the exact wording, where it appears, the source, the date, the method and the owner. Review it every quarter.',
          'This does three useful things. It stops unsupported claims from reaching the site. It gives sales a safe set of facts for conversations. And it gives your content team a clear list of proof to create, such as a measured case study or a published methodology.',
          'Start with the pages that matter most: the home page, pricing, product pages, security information and your top comparison pages. A first pass of 30 to 50 claims is usually enough to find the gaps. Give each claim a status, such as supported, needs a source or retire, and set a date for closing the open ones.',
        ],
      },
      {
        heading: 'Match proof to the buying stage',
        paragraphs: [
          'Early research. Plain facts and category explanations that an assistant can quote.',
          'Evaluation. Comparison guides, integration details, security documentation and customer stories with numbers.',
          'Risk review. Trials, sandboxes, references and contract terms that reduce the fear of a wrong decision.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          "Consider a hypothetical SMB analytics software provider whose site says it cuts reporting time dramatically. A buyer's assistant looks for support and finds no figure, no customer name and no method. A competitor's page says reports run faster for teams under 200 people and links to a dated customer story with a described setup.",
          "The first vendor loses nothing visible. The buyer simply shortlists the second. When the first vendor's team rewrites the claim with a range, a customer name, a date and a method note, the page becomes both more honest and easier to trust.",
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Audit every number. List each statistic on your site, note where it comes from and when, and remove what you cannot support.',
          'Write results the way a skeptic would. State the starting point, the change, the time frame and the method.',
          'Show the range. If results differ by company size or segment, say so. Honest ranges build trust.',
          'Borrow credibility from outside. Reviews, partner listings and analyst mentions carry weight because you did not write them.',
          'Offer a way to test. Where it makes sense, give buyers a trial, sandbox or reference call to reduce risk.',
          'Proof also has a shelf life. A result from several years ago, or from a product version that no longer exists, can hurt more than no result at all. Put review dates on case studies and retire the ones you cannot refresh.',
          'Sales teams benefit as much as marketing. A rep who repeats a claim the website has quietly removed creates a credibility problem during the one conversation where it matters most. Share the register, update it when claims change and give reps a short list of facts they can use without checking.',
          'We hold ourselves to the same rule. We publish only figures we can support, and we explain how they are measured.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Can we use customer quotes without a name? You can, but anonymous quotes carry far less weight. Ask for permission to name the company and the role. If a customer cannot be named, say what kind of company they are and what was measured.',
          'What if we cannot yet prove a claim? Say what you do know. Describe the approach, share early results with their limits, or start a measured pilot. Then update the claim when you have evidence.',
          'Does this apply to claims on our own data and service quality? Yes. Any figure, including data accuracy or delivery numbers, should state what it measures and how. Buyers and their tools will ask.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Forrester, Predictions 2027: B2B Go-To-Market Teams Must Adapt As AI Shifts Control To Buyers; Forrester, The State of Business Buying 2026; Forrester, The More AI Reshapes B2B, The More Human It Needs To Become.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-05',
    slug: 'ai-sdr-signal-based-outbound-2027',
    title: 'The AI SDR Honeymoon Is Over. What Replaces It?',
    excerpt:
      'Automated outreach flooded inboxes and taught buyers to ignore it. See why signal-based outbound with human judgment is the 2027 answer for B2B teams.',
    category: 'Outbound',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-13',
    publishedLabel: 'Dec 13, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-ai-sdr',
      '/images/blog/cover-04-signal-outbound.jpg',
      'Signal-based outbound sequence reaching a decision maker',
    ),
    tags: ['Outbound', 'AI SDR', 'Signal-Based Outbound'],
    faqItems: [
      {
        question: 'Should we cut our SDR team?',
        answer:
          'Not as a first move. Redesign the role first. Let SDRs spend less time on research and admin and more time on conversations with accounts that have a reason to talk.',
      },
      {
        question: 'Is cold calling coming back?',
        answer:
          'Phone is getting more attention because buyers assume it is a person on the line. It works best when it follows a real signal and a clear reason to call, not a script read to a long list.',
      },
      {
        question: 'How do we measure signal-based outbound?',
        answer:
          'Track meetings held, opportunities created and pipeline velocity by signal type. Compare against your volume baseline over a full quarter before drawing conclusions.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Two years ago the pitch was simple. Software could research, write and send outreach at a volume no human team could match, and many teams bought in. Today many of those same teams are rethinking the plan.',
          "Volume was never the real limit in outbound. Relevance was. When every vendor can send thousands of personalized-sounding emails, buyers learn to spot them and mailbox providers learn to filter them. Industry write-ups through 2026 describe falling reply rates, damaged sender reputations and a wave of paused pilots. 6sense's 2025 Buyer Experience Report found that unsolicited SDR and BDR outreach plays only a minimal role when buyers first engage.",
          'That does not mean outbound is finished. It means the version built on volume is. This post looks at why the first wave stalled and what a better version looks like for demand generation and lead generation teams in 2027.',
        ],
      },
      {
        heading: 'Why the first wave stalled',
        paragraphs: [
          'Everyone got the same tool. When the cost of sending drops to near zero, every competitor sends more. Each message buys less attention than the one before it.',
          'Buyers learned the pattern. Polished, perfectly structured and oddly relevant messages are now treated with suspicion. Some buyers look for human signals, such as a phone call or a voice note, because they are harder to fake.',
          'Filters improved. Mailbox providers and security tools increasingly detect templated, high-volume patterns. Weak authentication and old lists make it worse.',
          'Personalization stayed shallow. A first line that mentions a recent post is not the same as understanding why this account needs help now.',
          'Judgment went missing. Removing the person from the loop removed the check on timing, tone and fit.',
          'Even the optimists are cautious. A 2026 study of 120 B2B sales professionals by Belkins found that roughly a third plan to replace their SDR team with AI eventually, and the same analysis stresses where automation breaks and where people are still needed. The tension is real, and the answer is not all or nothing.',
        ],
      },
      {
        heading: 'The buyer still wants a human at key moments',
        paragraphs: [
          "Gartner's 2026 research shows why. Buyers prefer to do much of their research on their own, with 67% preferring a rep-free experience. Yet 69% prefer to validate AI-generated insights with a sales rep. People do not want to be chased. They do want a knowledgeable person when it matters.",
          'Outbound that respects that pattern waits for a reason, arrives with something useful and gets out of the way if the account is not ready.',
        ],
      },
      {
        heading: 'What still works: signal-based outbound',
        paragraphs: [
          'Outreach with a reason still works. A real change at the account, sent to the right role, by a person who has read the context. We call that signal-based outbound, and it has four parts.',
          'A reason. A signal tied to a real topic, event or change, such as a hiring pattern, a product launch or repeated research on your category.',
          'The right role. A person whose job is affected by the signal, not a name pulled from a list.',
          'Relevance. A message that connects the signal to a problem they own, in plain language.',
          'Restraint. Fewer touches, spaced out, and a clean exit if there is no interest.',
        ],
      },
      {
        heading: 'Where AI helps and where people lead',
        paragraphs: [
          'Use AI for the work that benefits from speed and memory: researching accounts, summarizing what changed, drafting options, cleaning data and keeping records. Keep people on the work that depends on judgment: choosing which accounts to contact, deciding what to say, handling replies and objections, and running the first conversation.',
          'The best configurations we see keep a human approval step on any message that reaches a senior buyer. That is slower than full automation, and it is the reason the messages work.',
          'Teams that get this right often describe the same shift. SDRs spend less time on keystrokes and more time on preparation. Managers coach on judgment, such as whether a signal is strong enough to act on, instead of counting activities.',
        ],
      },
      {
        heading: 'Channel mix matters',
        paragraphs: [
          "Email alone is crowded. Combining email with phone and executive appointment setting means one blocked channel does not stall the account. Phone also carries a built-in human signal. Plan sequences around the account's situation, not a fixed number of steps.",
          'Channel choice is only half of the plan. Sequence matters just as much. A phone attempt that follows an email referring to the signal feels like a follow up from a real person. A phone attempt with no context feels like a cold list. Whichever channel goes first, each touch should add something new, such as a short idea, a relevant article or a question, instead of repeating that you are checking in.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical Director of Finance Systems at a mid-sized manufacturer. Over three weeks, the company posted openings for ERP administrators and an integration analyst, and several people from the account read pages about migration and data conversion.',
          'A volume sequence would send this person the same four-step template as thousands of other contacts. A signal-based approach would send one short note to the Director and one to the VP of Operations. Each note would refer to the project as a business problem, not to the tracking, and offer one useful piece of material. If neither replies, a person would call once, then pause.',
          'The volume approach sends more messages. The signal-based approach starts better conversations.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Send fewer, better messages. Limit outreach to accounts showing a real signal in the past few weeks.',
          'Keep a person on every send that matters. Let tools research and draft. Let a human approve and own the message.',
          'Mix channels. Combine email, phone and executive appointment setting so one blocked channel does not stall the account.',
          'Fix the foundations. Verified contacts, authenticated domains and clean suppression lists come before any new sequence.',
          'Measure meetings that become opportunities. Emails sent is a cost number, not a result.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Should we cut our SDR team? Not as a first move. Redesign the role first. Let SDRs spend less time on research and admin and more time on conversations with accounts that have a reason to talk.',
          'Is cold calling coming back? Phone is getting more attention because buyers assume it is a person on the line. It works best when it follows a real signal and a clear reason to call, not a script read to a long list.',
          'How do we measure signal-based outbound? Track meetings held, opportunities created and pipeline velocity by signal type. Compare against your volume baseline over a full quarter before drawing conclusions.',
          'If you want outbound that starts with a reason, Talk to Our Sales Team at sales@demandflowmedia.com.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          '6sense, 2025 Buyer Experience Report; Gartner press release, May 20, 2026; Belkins, AI SDR study (2026); MarTech, analysis of AI use in go-to-market (2026).',
        ],
      },
    ],
  },
  {
    id: 'art-2027-06',
    slug: 'intent-signals-iqa-2027',
    title:
      'Intent Data Goes Mainstream: How to Stand Out When Everyone Sees the Same Signal',
    excerpt:
      'When every vendor buys the same intent feeds, the edge moves to fit and context. Learn how Intent-Qualified Accounts turn signals into accounts worth working.',
    category: 'Signals and data',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-11',
    publishedLabel: 'Dec 11, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-intent',
      '/images/blog/cover-01-iqa-signals.jpg',
      'Layered intent signals converging on a qualified account',
    ),
    tags: ['Intent Data', 'IQAs', 'Signal Scoring'],
    faqItems: [
      {
        question: 'Is third-party intent data still worth buying?',
        answer:
          'It can be a useful input, especially for finding accounts you would not have identified. It should not be your only input, and it should never replace a fit check.',
      },
      {
        question: 'Which first-party signals matter most?',
        answer:
          'Repeat visits to pricing, integration, security and comparison pages, multiple roles from one account, event attendance and replies. Weight them by how close they are to a buying decision.',
      },
      {
        question: 'Does an IQA replace our scoring model?',
        answer:
          'It can sit beside it or replace the lead-level part. The key difference is that an IQA is judged at the account level and includes fit and buying group presence.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Intent data used to be an edge. Heading into 2027 it is a baseline. Many of your competitors see the same surge on the same account in the same week, and they all send the same email.',
          'Several B2B martech voices have argued that public signals will become commodities, while signals a company collects on its own will keep their value. We agree with the direction. The edge now comes from combining signals with fit and context, and from acting on them with judgment.',
          'This post explains how to do that, and how we define Intent-Qualified Accounts (IQA) so that a signal turns into a conversation worth having.',
        ],
      },
      {
        heading: 'From advantage to table stakes',
        paragraphs: [
          'When intent data was new, seeing an account research your category was rare. Now most serious demand programs buy at least one feed. The result is crowded outreach to the same accounts, at the same time, with the same hook. The buyer feels watched and spammed in the same week.',
          'Buyers are also harder to see. Forrester describes them as less visible and more reliant on AI tools and wider networks, and Gartner finds that 67% prefer a rep-free experience. Much of the research that matters happens where no feed can see it.',
          'The practical consequence is that more data does not mean more insight. A team with three feeds and no fit rules often performs worse than a team with one feed and a strict ideal customer profile, because the first team spends its energy on noise. Before buying another source, ask whether the sources you already have are fully used.',
        ],
      },
      {
        heading: 'Public signals and proprietary signals',
        paragraphs: [
          'Public or third-party signals. Topic surges, content consumption on other sites and category research. Useful, widely available and easy to copy.',
          'First-party signals. Visits to your pricing, integration and comparison pages, repeat sessions, event attendance, replies and product usage. Specific to you, and usually a stronger sign of fit.',
          'Account context. Hiring patterns, leadership changes, funding, technology changes and company news. Explains why now.',
          'Relationship signals. Past conversations, prior customers and shared connections. Rarely available to competitors.',
          "The more of these layers you combine, the less your view looks like everyone else's.",
          'Teams often find that their strongest signals are the ones they already own but never look at together: web visits, event lists, webinar questions, sales call notes and reply data. Pulling these into one account level view is often a better first step than adding a new vendor.',
        ],
      },
      {
        heading: 'A signal is not a reason',
        paragraphs: [
          'A topic surge tells you an account is reading about your category. It does not tell you whether the account fits your ideal customer profile, whether the right roles are involved or whether the timing is real. That is why we define Intent-Qualified Accounts (IQA) beyond traditional intent alerts by confirming fit, buying group presence and recent behavior, not just a topic spike.',
        ],
      },
      {
        heading: 'Four tests before you act',
        paragraphs: [
          'Fit. Does the account match your ICP on size, industry, region and technology?',
          'Buying group. Are several roles researching, or just one person?',
          'Recency and repeat. Is activity rising over weeks, or was it a single spike?',
          'Your own data. Do the visits to your own pages match the topic the signal suggests?',
          'An account that passes all four is worth a call. An account that passes one is worth watching.',
          'The tests are meant to keep two mistakes small. Calling an account too early burns a contact and teaches the buying group to ignore you. Waiting too long hands a competitor the first conversation.',
        ],
      },
      {
        heading: 'Build a signal ladder',
        paragraphs: [
          'Not every signal deserves the same response. A ladder keeps the team consistent.',
          'Signals are only useful when everyone responds to them the same way. Write the response ladder down in plain language and review it every quarter, because signals that once predicted meetings can drift as competitors copy your plays.',
          'Watch. Early research on a broad topic. Add to monitoring and nurture. No outreach yet.',
          'Warm. Repeat research plus fit. Run programmatic reach to the buying group and prepare a first note.',
          'Engage. First-party visits to pricing or comparison pages, or several roles active. Hand to sales with context.',
          'Act now. A direct request, an event attendance or a strong trigger event. Personal outreach the same day.',
        ],
      },
      {
        heading: 'Avoid the creepy line',
        paragraphs: [
          'Buyers know they leave traces. They still do not like being told you watched them. Do not write a message that lists the pages someone visited. Refer to the problem the signal suggests, not the tracking behind it. A good outreach note reads like it came from someone who understands the role, not someone who read a log.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Two hypothetical HRMS vendors both see an account researching payroll compliance. Vendor A sends an email to the HR manager the same day, quoting the topic. Vendor B checks the account against its ICP, finds that three roles have visited its compliance page over two weeks, confirms the company recently opened a second location and sends a short note to the VP of People and the finance lead with a compliance checklist.',
          'Both vendors used the same signal. Only one used it as a reason.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Rank by fit first. Remove accounts that do not match your ICP before you look at any signal.',
          'Add first-party signals. Combine what you see on your own site with outside research activity.',
          'Define the ladder. Agree on what each level triggers and who owns it.',
          'Hand sales the why. Every IQA should arrive with the signal, the roles involved and a suggested first conversation.',
          'Retire what does not convert. If a signal type never leads to opportunities, stop paying for it.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Is third-party intent data still worth buying? It can be a useful input, especially for finding accounts you would not have identified. It should not be your only input, and it should never replace a fit check.',
          'Which first-party signals matter most? Repeat visits to pricing, integration, security and comparison pages, multiple roles from one account, event attendance and replies. Weight them by how close they are to a buying decision.',
          'Does an IQA replace our scoring model? It can sit beside it or replace the lead-level part. The key difference is that an IQA is judged at the account level and includes fit and buying group presence.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Chief Marketing Technologist, Predictions for B2B Go-To-Market in 2026; Forrester, Predictions 2027: B2B Go-To-Market Teams Must Adapt As AI Shifts Control To Buyers; Gartner press release, March 9, 2026.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-07',
    slug: 'mql-to-iqa-account-based-pipeline',
    title: 'From MQLs to IQAs: Count Accounts in Market, Not Form Fills',
    excerpt:
      'Form fills measure curiosity. IQAs measure accounts with fit, buying group activity and a reason to act. See how to make the switch in 2027.',
    category: 'Pipeline strategy',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-09',
    publishedLabel: 'Dec 9, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-mql-iqa',
      '/images/blog/cover-07-saas-expansion.jpg',
      'Pipeline dashboard shifting from lead counts to accounts in market',
    ),
    tags: ['MQL', 'IQA', 'Pipeline Metrics', 'Intent-Qualified Accounts'],
    faqItems: [
      {
        question: 'Do we stop capturing form fills?',
        answer:
          'No. A form fill is still a strong signal. It just should not be the only one, and it should be read at the account level.',
      },
      {
        question: 'Is an IQA the same as intent data?',
        answer:
          'No. Intent data is one input. An IQA also requires fit and buying group presence, and it is judged at the account level.',
      },
      {
        question: 'How long does the switch take?',
        answer:
          'A quarter side by side is a reasonable pilot. Many teams run both models for longer while they build trust and clean up their data.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'The MQL was built for a world where interest meant a form. In 2027 buyers research without telling anyone. They read, ask an assistant, compare vendors and talk to peers. A form fill is the smallest visible part of that.',
          "Gartner's 2026 research found that 67% of B2B buyers prefer a rep-free experience and 70% prefer a fully digital, self-service one. Forrester describes buyers as less visible than before. If most research is invisible, a model that waits for a form will always arrive late.",
          'This post explains what an Intent-Qualified Account (IQA) is, how it differs from an MQL and how to move from one to the other without starting a fight between sales and marketing.',
        ],
      },
      {
        heading: 'What the MQL was built to do',
        paragraphs: [
          'The MQL solved a real problem. Marketing needed a way to tell sales which leads were worth a call, and a score based on form fills, downloads and email clicks did that when buyers had to identify themselves to learn anything. Over time the score became a target. Teams chased volume, sales learned to distrust the list and the argument about lead quality never ended.',
          'A fair defense of the MQL is that it gave teams a shared number, and any replacement has to offer the same clarity. The problem is not the number. It is what the number leaves out.',
          'The model has three weaknesses in the 2027 buying environment.',
          'It sees one person. A single contact is scored while the buying group of ten or more is ignored.',
          'It sees the visible part. Anonymous research, AI assistants and peer conversations leave no form fill.',
          'It rewards activity. A student downloading an ebook can score higher than an executive who quietly read your pricing page.',
        ],
      },
      {
        heading: 'What an IQA is',
        paragraphs: [
          'An Intent-Qualified Account is an account that matches your ideal customer profile, shows recent research or engagement tied to your category, and has more than one relevant role involved. We define Intent-Qualified Accounts beyond traditional MQLs by monitoring intent signals across the buying group, not just form fills.',
        ],
      },
      {
        heading: 'What an IQA tells sales that an MQL does not',
        paragraphs: [
          'Why now. A signal tied to a real topic or change, not just a download.',
          'Who is involved. The roles at the account that are researching, not one contact.',
          'Whether it fits. A check against your ideal customer profile before sales spends time.',
          'What to say. The topics and pages that show what the account cares about.',
        ],
      },
      {
        heading: 'How the funnel language changes',
        paragraphs: [
          'The terms below fit together. Each answers a different question.',
          'IQA. Is this account in market and a good fit? Judged at the account level.',
          'SAL. Has sales accepted the opportunity against written criteria? A Sales Accepted Lead is a handoff agreement, not just a score.',
          'PQL. For product-led motions, has this user reached real value in a trial or free tier?',
          'Buying group. Which roles are engaged, and which are missing?',
        ],
      },
      {
        heading: 'How to make the switch without a fight',
        paragraphs: [
          'Do not retire the MQL in a day. Run both for a quarter. Agree on a written definition with sales, including what a SAL looks like, and track pipeline velocity alongside lead counts. When the data shows IQAs moving faster to opportunity, the conversation about targets becomes easy.',
          'Share the logic openly. Sales leaders do not trust a black box. Show them the signals, the fit checks and the roles behind each account.',
          'It also helps to name what stays the same. Lead capture, email programs, events and content all continue. What changes is the unit of judgment, from a person with a score to an account with a story.',
          'Expect some friction over targets. Marketing teams are often measured on lead volume, and a switch can look like a lower number. Agree early with leadership on what the new numbers mean, and report both views for a period so that no one feels the goal moved without notice.',
        ],
      },
      {
        heading: 'The scoreboard that fits',
        paragraphs: [
          'Accounts in market. How many ICP accounts show qualifying signals this month?',
          'Role coverage. How many relevant roles at each account have you reached?',
          'Sales acceptance. What share of handed-off accounts does sales accept, and why do they reject the rest?',
          'Opportunities created. How many accounts become real pipeline?',
          'Velocity. How quickly do accounts move from first signal to opportunity?',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical team with a monthly target of 500 MQLs. They hit it every month. Sales accepts fewer than a third and complains about quality. The team runs a pilot. For one quarter, it also tracks IQAs for a defined list of 300 ICP accounts, reports them with their signals and roles, and agrees on SAL criteria with sales.',
          'One useful habit during the pilot is to record why sales rejects an account. Reasons such as wrong role, poor fit or bad timing point to specific fixes in the definition, and they give both teams a shared language for improving it.',
          'By the end of the quarter, the team can compare two lists. The MQL list is long and loosely tied to opportunities. The IQA list is shorter, with clearer reasons and roles attached. The sales team can say which list it would rather call. The argument stops being about volume and becomes about evidence.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Write the IQA definition with sales. Include fit, roles, signal type and recency.',
          'Run a 90 day side by side. Compare conversion to opportunity and time to first meeting.',
          'Agree on SAL criteria. Put them in writing and review rejections weekly.',
          'Change the scoreboard. Report accounts in market and opportunities created, not form fills.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Do we stop capturing form fills? No. A form fill is still a strong signal. It just should not be the only one, and it should be read at the account level.',
          'Is an IQA the same as intent data? No. Intent data is one input. An IQA also requires fit and buying group presence, and it is judged at the account level.',
          'How long does the switch take? A quarter side by side is a reasonable pilot. Many teams run both models for longer while they build trust and clean up their data.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Gartner press release, March 9, 2026; Forrester, Predictions 2027: B2B Go-To-Market Teams Must Adapt As AI Shifts Control To Buyers.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-08',
    slug: 'b2b-email-deliverability-2027',
    title: 'No Authentication, No Inbox: The 2027 Email Rules for B2B Senders',
    excerpt:
      'Gmail, Yahoo and Microsoft now reject non-compliant bulk mail. See the authentication and list hygiene steps B2B teams need before 2027 campaigns.',
    category: 'Email',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-07',
    publishedLabel: 'Dec 7, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-email',
      '/images/blog/cover-04-signal-outbound.jpg',
      'Authenticated email stream reaching the inbox',
    ),
    tags: ['Email Deliverability', 'SPF', 'DKIM', 'DMARC'],
    faqItems: [
      {
        question: 'Do the rules apply if we send fewer than 5,000 emails a day?',
        answer:
          'Authentication is still expected, and poor practices hurt you at any volume. The stricter bulk requirements apply above the threshold, but it is safer to meet them either way.',
      },
      {
        question: 'Does this affect Google Workspace and Microsoft 365 recipients?',
        answer:
          'The formal consumer rules differ from how corporate systems filter, but the signals they use overlap: authentication, complaints, sending patterns and content. Treat the consumer rules as the minimum.',
      },
      {
        question: 'Is a DMARC policy of none enough?',
        answer:
          'For basic compliance with the bulk sender rules, a published DMARC record is required, and none can satisfy it. Stronger policies such as quarantine or reject give more protection and are required for features such as BIMI.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'For years, email rules were warnings. Now they are walls. Google and Yahoo announced new bulk sender requirements in late 2023 and began enforcing them in February 2024. Google started rejecting some non-compliant traffic that April. Microsoft followed for its Outlook consumer domains, with enforcement beginning May 5, 2025, and Gmail increased enforcement again in November 2025. Mail that fails is now often rejected outright with a permanent error instead of being sent to spam.',
          'Industry guides published through 2026 describe the same direction: the three largest mailbox providers now enforce a common core of rules, and the gap between compliant and non-compliant programs keeps widening. For B2B teams that rely on email for demand generation and outbound, this is a pipeline issue, not an IT footnote.',
          'Remember that the rules are a floor, not a goal. Mailbox providers also look at engagement. Messages that people open, reply to and rescue from the spam folder help your reputation, and messages that are ignored or deleted unread hurt it. That is another reason relevance and timing matter as much as technical setup.',
        ],
      },
      {
        heading: 'Who the rules apply to',
        paragraphs: [
          'The formal rules target messages sent to personal accounts and senders above roughly 5,000 messages a day to those providers. Two points matter for B2B senders.',
          'Authentication is expected broadly. Even below the bulk threshold, senders to Gmail are expected to authenticate. Failing it hurts delivery for everyone.',
          "Corporate mailboxes use similar signals. Google's bulk sender enforcement applies to personal Gmail accounts, but business mail systems and security filters also judge authentication, complaints and sending patterns. Passing the consumer rules is a good proxy for passing the corporate ones.",
          'B2B senders also tend to share infrastructure, send from newer domains and work from lists that age quickly, so they often feel problems first.',
        ],
      },
      {
        heading: 'The basics that decide delivery',
        paragraphs: [
          'Authentication. SPF, DKIM and DMARC set up and passing on every sending domain, with the visible From domain aligned to them.',
          'Easy unsubscribe. One click, honored quickly. Marketing and promotional messages need a clear and working opt-out.',
          "Low complaints. Google's published guidance asks senders to keep spam complaint rates low, with a stated ceiling of 0.3%. Check the current guidance and aim well below it.",
          'Clean lists. Verified addresses, current roles and no purchased lists. Bounces and traps damage reputation quickly.',
          'Honest content. Subject lines and sender names that match the message.',
        ],
      },
      {
        heading: 'Why this is a data problem',
        paragraphs: [
          'Bounces and complaints usually trace back to old or wrong contact data. People change jobs, companies merge and addresses go stale. Aging lists are one of the main reasons B2B senders get into trouble. We verify contacts before outreach, and our contact verification runs at 99.8%. That protects your sender reputation as much as it protects your pipeline.',
          'Signals matter here too. Sending to a smaller group of accounts with a real reason to hear from you, in line with an IQA approach, produces fewer complaints than sending the same message to everyone in a database.',
          'A simple rule helps: if you could not comfortably explain why a person received a message, do not send it. Relevance is the best deliverability tool there is, because people who want a message do not report it.',
          'Think of each campaign as a small test of your reputation. If a send produces a spike in bounces or complaints, stop and investigate before the next one. A few days of pause costs less than weeks of recovery.',
        ],
      },
      {
        heading: 'Structure your sending',
        paragraphs: [
          'Separate your streams. Keep marketing mail, outreach and transactional mail on different domains or subdomains so a problem in one does not damage the others.',
          'Warm up gradually. New domains and new volumes should ramp up slowly, with engaged recipients first.',
          'Throttle by domain. Spread sends over time and avoid sudden spikes to a single provider.',
          "Monitor. Use the mailbox providers' own tools, such as Google Postmaster Tools, plus your own bounce and complaint reports.",
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical demand generation manager at an SMB HR software provider. Her team sends a monthly newsletter and a weekly outbound sequence from the same domain. After a list import, bounces rise. Complaints creep up, and one week replies drop sharply. A review shows that DMARC is set to monitor only, one sending tool is not aligned and about a fifth of the imported list is out of date.',
          'The fix has four steps. Authenticate and align every tool. Move outbound to a separate subdomain. Verify and remove stale contacts. Reduce volume to accounts with a fresh signal. Within a few weeks the bounce rate falls and replies recover, because the problem was never the copy.',
          'If you have never checked, start with an inventory. Send a test message to a few mailbox providers and confirm that SPF, DKIM and DMARC pass in the message headers. Then list every tool that sends mail in your name, from the email platform and the outreach tool to the survey tool, the webinar platform and the support desk. Each one needs to be authenticated, and each one is a place where alignment can break without anyone noticing.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Audit every sending domain. Confirm SPF, DKIM and DMARC pass and fix failures first.',
          'Separate your streams. Keep outreach and marketing mail on different domains and monitor each.',
          'Verify before you send. Remove invalid, role-changed and risky addresses on a schedule.',
          'Send to fewer, better contacts. Signal-triggered email to the right roles beats broad sends.',
          'Review bounces and complaints weekly. Treat a rising rate as an early warning, not a report line.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Do the rules apply if we send fewer than 5,000 emails a day? Authentication is still expected, and poor practices hurt you at any volume. The stricter bulk requirements apply above the threshold, but it is safer to meet them either way.',
          'Does this affect Google Workspace and Microsoft 365 recipients? The formal consumer rules differ from how corporate systems filter, but the signals they use overlap: authentication, complaints, sending patterns and content. Treat the consumer rules as the minimum.',
          'Is a DMARC policy of none enough? For basic compliance with the bulk sender rules, a published DMARC record is required, and none can satisfy it. Stronger policies such as quarantine or reject give more protection and are required for features such as BIMI.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Red Sift, 2026 guide to bulk email sender requirements; Courier, Email sender requirements (July 2026); Validity, 2026 Email Deliverability Benchmark Report; Google email sender guidelines.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-09',
    slug: 'b2b-privacy-demand-generation-2027',
    title: 'Privacy-Ready Demand Generation: What Changes in 2027',
    excerpt:
      'New US state privacy laws take effect in 2027. See what B2B demand teams should review in data sourcing, consent and opt-outs. General information only.',
    category: 'Data and compliance',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-05',
    publishedLabel: 'Dec 5, 2026',
    readingTimeMinutes: 8,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-privacy',
      '/images/blog/cover-09-crm-architecture.jpg',
      'Privacy compliance shield over a B2B data pipeline',
    ),
    tags: ['Privacy', 'Compliance', 'CASL', 'GDPR'],
    faqItems: [
      {
        question: 'Do state privacy laws cover B2B contacts?',
        answer:
          "It depends on the state and the type of data. Some exempt business contact data in whole or in part and some do not. California's exemption has expired. Ask counsel how each law applies to your use.",
      },
      {
        question: 'Is legitimate interest enough for B2B outreach in Europe?',
        answer:
          'It can be a lawful basis for some B2B marketing, but it requires a balancing test, and national electronic marketing rules vary. Review each country you target.',
      },
      {
        question: 'Where can we send privacy questions about your data?',
        answer: 'Write to privacy@demandflowmedia.com or dpo@demandflowmedia.com.',
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'This post is general information and not legal advice. Privacy rules differ by place, by type of data and by how you use it. Confirm what applies to your business with qualified counsel.',
          "Privacy rules keep expanding, and 2027 adds more. Louisiana and Oklahoma comprehensive privacy laws take effect on January 1, 2027, Alabama follows on May 1, 2027 and Vermont on January 1, 2028. A December 2026 law firm update also lists amendments to existing laws, such as Delaware's, and notes a California risk assessment deadline on December 31, 2027. Across the US, roughly two dozen states now have comprehensive consumer privacy laws.",
          'In Europe, the EU AI Act continues its phased rollout. Rules for general-purpose AI models began to apply in August 2025, transparency duties apply to certain AI systems and AI-generated content, and some high-risk timelines have been delayed under the Digital Omnibus package adopted on June 29, 2026.',
          'For demand generation teams, none of this is abstract. The data you source, the tools you use and the messages you send all touch these rules.',
          'Because the landscape moves quickly, the useful habit is a calendar, not a memory. List the effective dates that affect your markets, assign an owner for each and set a review about three months ahead of each one. That way new rules arrive as scheduled work, not as surprises.',
        ],
      },
      {
        heading: 'The US patchwork',
        paragraphs: [
          'There is still no single federal privacy law. State laws share a common structure but differ in details, so a program that satisfies one state may not satisfy another. Points worth knowing for 2027:',
          'A practical way to cope with the patchwork is to build to the stricter standard where it is cheap to do so. For example, honoring opt-outs and deletion requests across all systems, no matter where the recipient lives, is simpler than applying different handling by location. Where rules differ in ways that matter, such as consent for sensitive data, document the difference and confirm it with counsel.',
          'New laws. Louisiana and Oklahoma on January 1, 2027, Alabama on May 1, 2027 and Vermont on January 1, 2028.',
          'Sensitive data. Several of the newer laws require opt-in consent to process sensitive data. Louisiana also requires recognition of opt-out preference signals.',
          'Data brokers. States are paying more attention to data broker registration and transparency, and definitions vary by state.',
          'Profiling and automated decisions. Some laws give people rights to opt out of profiling and require assessments for higher-risk processing.',
          "Business contact data. Treatment varies. Some states exempt business-to-business contact data in part. California's exemption has expired, so do not assume a general exemption applies.",
        ],
      },
      {
        heading: 'Canada and EMEA',
        paragraphs: [
          "Canada. Canada's anti-spam law, CASL, requires consent for commercial electronic messages, with limited exceptions for implied consent. Privacy law adds rules on how personal information is collected and used.",
          'EU and UK. GDPR and UK GDPR require a lawful basis for processing. Many B2B teams rely on legitimate interest, but national rules on electronic marketing to business contacts differ by country, so check each market.',
          'AI transparency. The EU AI Act includes transparency duties when people interact with AI systems or see AI-generated content. If you use AI for chat, voice or generated messages, check what applies.',
        ],
      },
      {
        heading: 'Why demand teams should care',
        paragraphs: [
          'Demand generation touches personal data at every step: sourcing contacts, enriching records, retargeting visitors, scoring accounts and using AI tools to draft outreach. A gap anywhere in that chain can become your problem, even when a vendor supplied the data. Regulators and plaintiffs increasingly look at whether companies honor requests and opt-outs across every system, not just one.',
          'Vendors are a particular blind spot. A data provider may promise that its records are compliant, but you remain responsible for how you use them. Ask for plain answers about sourcing, notices and update frequency, and keep the answers on file. If a vendor cannot explain where its data comes from, treat that as a finding.',
          'Opt-outs deserve their own note. A person who asks to be removed is testing your process, and a second message after the request is the fastest route to a complaint. One central suppression list, updated daily and read by every tool, solves most of the problem.',
        ],
      },
      {
        heading: 'A practical data checklist',
        paragraphs: [
          'Source. Where did each contact come from, and what was the person told?',
          'Purpose. What are you using it for, and does that match what was disclosed?',
          'Verification. How often is each contact checked for accuracy?',
          'Opt-outs. Does an unsubscribe or deletion request reach every system?',
          'Retention. How long do you keep records, and who decides?',
          'Vendors. What do your data and tool providers do with the data, and who else receives it?',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical lead generation director at an enterprise software provider. A recipient in a newly covered state asks to opt out of marketing and requests deletion. The request reaches the email platform, but not the outbound tool, the ads audience or the enrichment vendor. Two weeks later the person receives a call and a retargeted ad.',
          'Nothing malicious happened. The process simply stopped at the first system. A data map, a single suppression list and a defined owner for requests would have prevented it.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Map your data. Know where every contact came from, what you told them and what they agreed to.',
          'Honor opt-outs everywhere. Update suppression across email, ads and outreach tools, and respect opt-out preference signals.',
          'Question your vendors. Ask how data is sourced, how often it is verified and how opt-outs flow back to you.',
          'Disclose AI use where required. Check the rules for chat, voice and generated content in each market you serve.',
          'Review with counsel. Schedule a yearly check as new state laws come into force.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          "Do state privacy laws cover B2B contacts? It depends on the state and the type of data. Some exempt business contact data in whole or in part and some do not. California's exemption has expired. Ask counsel how each law applies to your use.",
          'Is legitimate interest enough for B2B outreach in Europe? It can be a lawful basis for some B2B marketing, but it requires a balancing test, and national electronic marketing rules vary. Review each country you target.',
          'Where can we send privacy questions about your data? Write to privacy@demandflowmedia.com or dpo@demandflowmedia.com.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Holland & Knight, Time for a Tune-Up: 2027 Privacy and AI Law Changes (December 17, 2026); Venable, 2026 Mid-Year State Privacy Law Update; American Bar Association, Corporate Counsel newsletter, 2026; McGuireWoods, 2026 privacy and AI outlook.',
        ],
      },
    ],
  },
  {
    id: 'art-2027-10',
    slug: 'sales-handoff-human-validation-sal',
    title: 'Humans Validate What AI Finds: Designing the Sales Handoff for 2027',
    excerpt:
      'Most buyers want to check AI research with a real person at key moments. See how to design SAL handoffs and PQL motions for self-directed buyers.',
    category: 'Sales alignment',
    author: SERIES_AUTHOR,
    publishedAt: '2026-12-03',
    publishedLabel: 'Dec 3, 2026',
    readingTimeMinutes: 7,
    featured: false,
    isSampleContent: false,
    image: cover(
      'blog-2027-sal',
      '/images/blog/cover-05-pql-capture.jpg',
      'Sales rep receiving a qualified handoff with full context',
    ),
    tags: ['SAL', 'PQL', 'Sales Handoff'],
    faqItems: [
      {
        question: 'How fast should sales respond to a handoff?',
        answer:
          'Agree on a service level and measure it. Many teams use a same-day or next-business-day response for accounts with active signals. The right number depends on your sales capacity and deal size.',
      },
      {
        question: 'What if reps reject too many accounts?',
        answer:
          'Review the reasons. If the problem is fit, tighten the ICP. If it is timing, adjust the signal rules. If it is missing roles, improve role coverage before the handoff.',
      },
      {
        question: 'Can marketing and sales agree on one definition?',
        answer:
          "Yes, and it is the most valuable step. Write the definition together, test it on last quarter's accounts and revise it when the data disagrees.",
      },
    ],
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          "Buyers are pulled in two directions. Gartner's 2026 research found that 67% prefer a rep-free experience and 70% prefer fully digital self-service. In the same body of research, 69% said they prefer to validate AI-generated insights with a sales rep. They want to do most of the work alone, then call a person when the stakes rise.",
          'That creates a design problem for demand generation and sales teams. The old handoff assumed that a lead was ready when it filled out a form. The new one has to find the moment when a self-directed buyer wants a human, and then make sure the human arrives prepared.',
        ],
      },
      {
        heading: 'What that means for the handoff',
        paragraphs: [
          'The moment to hand over is not when someone fills out a form. It is when they reach a decision point: a pricing question, a security review, a need to align internally. Sales has to arrive with context, because the buyer has already done the reading and will not repeat it.',
          "Gartner advises sales leaders to redesign roles around AI-augmented workflows, so sellers can focus on judgment, empathy and helping buyers move forward. Marketing's side of that redesign is the handoff itself: giving sellers the signal, the roles and the story before the first call.",
          'The same logic applies to timing. A buyer who has read a security page and a pricing page in the same day is closer to a conversation than one who read a single blog post. Handing the first account to sales within hours, with that context attached, feels helpful. Handing over the second one feels like a chase.',
        ],
      },
      {
        heading: 'Two ways in: SAL and PQL',
        paragraphs: [
          'For sales-assisted motions, agree in writing with sales on what makes a Sales Accepted Lead (SAL). A SAL is not just a score. It is a handoff agreement: marketing delivers an account that meets stated criteria, and sales agrees to work it within a stated time.',
          'For product-led motions, Product Qualified Leads (PQL) show which trial or free-tier users have reached real value and are ready for a conversation. Forrester notes that trials have become essential for reducing risk in larger purchases, so a good trial experience and a clear PQL definition give self-directed buyers what they want and give sales a reason to call.',
          'Both models share the same goal: let the buyer move at their own pace, and put a person in the room at the right time.',
          'Both models need a clear owner. Someone should be accountable for the definition, the data behind it and the service level. When ownership is shared by everyone, it tends to belong to no one.',
        ],
      },
      {
        heading: 'What belongs in a SAL definition',
        paragraphs: [
          'Fit. The account matches the ideal customer profile on agreed attributes.',
          'Signal. A defined buying signal, with a date and a source.',
          'Roles. At least a stated number of relevant roles identified, with verified contact data.',
          'Context. What the account has read, attended or asked.',
          'Next step. A suggested first conversation and a reason the buyer would take it.',
          'Service level. How quickly sales will act and what happens if it does not.',
        ],
      },
      {
        heading: 'What belongs in a PQL definition',
        paragraphs: [
          'Usage. The actions that show real value, such as completing a setup, inviting teammates or hitting a usage threshold.',
          'Fit. The account matches the ICP, not only the user.',
          'Intent to expand. Signals such as viewing pricing or limits, or requesting more seats.',
          'Route. Who calls, when and with what offer.',
        ],
      },
      {
        heading: 'The handoff package',
        paragraphs: [
          'When sales receives an account, the package should answer five questions without a meeting: who is involved, why now, what they have read, what they are likely to ask and what a good first conversation looks like. If a rep has to dig for any of that, marketing has not finished the job.',
          'Keep the package short. A rep with a few minutes before a call will read five lines, not five pages. Lead with the reason the account is in front of them, then the roles, then the questions to expect.',
        ],
      },
      {
        heading: 'Close the loop',
        paragraphs: [
          'Rejection is information. Each time sales declines an account, record the reason in a short list of agreed categories, such as poor fit, wrong timing or missing roles. Review the pattern weekly. If one reason dominates, change the definition, the signal or the target list.',
          'Keep the review short and regular. A weekly fifteen minute meeting between a marketing lead and a sales manager, looking at accepted and rejected accounts side by side, often does more than a quarterly review deck. It builds shared language, and it catches definition problems while they are small.',
        ],
      },
      {
        heading: 'An illustrative scenario',
        paragraphs: [
          'Consider a hypothetical SMB workflow software company with a free tier and a small sales team. Reps used to call anyone who signed up. Many calls reached students and freelancers.',
          'The team defines a PQL as an account on the target list where at least three teammates have joined, one integration is connected and an admin has viewed the pricing page. Matching accounts go to a rep within a day, with the usage summary attached. Everyone else receives self-service guidance.',
          'The change is simple. Reps spend more time with accounts that show value and intent, and buyers who want to explore alone are left alone until they raise a hand.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Define the decision moments. List the points where your buyers ask for a person and route those accounts first.',
          'Write the SAL and PQL criteria with sales. Put them in a shared document and review them every quarter.',
          'Hand over the story. Send sales the signal, the roles, the pages read and the open questions.',
          'Set a response rule. Agree on a clear response time for accepted opportunities.',
          'Track rejections with reasons. Every rejected handoff should teach marketing something.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'How fast should sales respond to a handoff? Agree on a service level and measure it. Many teams use a same-day or next-business-day response for accounts with active signals. The right number depends on your sales capacity and deal size.',
          'What if reps reject too many accounts? Review the reasons. If the problem is fit, tighten the ICP. If it is timing, adjust the signal rules. If it is missing roles, improve role coverage before the handoff.',
          "Can marketing and sales agree on one definition? Yes, and it is the most valuable step. Write the definition together, test it on last quarter's accounts and revise it when the data disagrees.",
          'Want to design a handoff your reps will actually accept? Talk to Our Sales Team at sales@demandflowmedia.com.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Gartner press release, May 20, 2026; Gartner press release, March 9, 2026; Forrester, The State of Business Buying 2026.',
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
