export const CAREER_DEPARTMENTS = [
  'Software Development',
  'Digital Marketing',
  'Sales & Business Development',
  'Human Resources',
  'Operations',
  'Content & Creative',
] as const;

export type CareerDepartment = (typeof CAREER_DEPARTMENTS)[number];

export const EMPLOYMENT_TYPES = ['Full-Time', 'Contract', 'Internship'] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

export const WORK_LOCATIONS = ['Remote', 'Hybrid', 'On-Site'] as const;
export type WorkLocation = (typeof WORK_LOCATIONS)[number];

export interface WhyWorkPillar {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface CultureGallerySlot {
  id: string;
  category: string;
  title: string;
  description: string;
  placeholderLabel: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: CareerDepartment;
  employmentType: EmploymentType;
  location: WorkLocation;
  experience: string;
  shortDescription: string;
  responsibilities: readonly string[];
  qualifications: readonly string[];
  isSampleVacancy: boolean;
}

export interface JobCategorySummary {
  department: CareerDepartment;
  tagline: string;
  focusAreas: string;
}

export interface HiringStage {
  step: string;
  title: string;
  summary: string;
}

export const WHY_WORK_WITH_US_ITEMS: readonly WhyWorkPillar[] = [
  {
    id: 'signal-mastery',
    badge: 'Pillar 01 · Signal Mastery',
    title: 'Domain Depth in Signal-Qualified Demand',
    description:
      'Work directly with Intent-Qualified Accounts (IQAs), Buying Group Marketing, and pipeline velocity metrics instead of surface-level MQL vanity counts.',
  },
  {
    id: 'technical-rigor',
    badge: 'Pillar 02 · Data & Craft',
    title: 'First-Party Infrastructure & Verification Rigor',
    description:
      'Build scalable TypeScript, Next.js, PostgreSQL, and multi-pass contact verification systems with zero tolerance for brittle shortcuts.',
  },
  {
    id: 'cross-functional',
    badge: 'Pillar 03 · Collaboration',
    title: 'Aligned Cross-Functional Campaign Pods',
    description:
      'Partner daily across demand strategists, data operations, engineering, and editorial specialists with shared SAL accountability.',
  },
  {
    id: 'merit-progression',
    badge: 'Pillar 04 · Advancement',
    title: 'Transparent Career & Leadership Progression',
    description:
      'Grow into senior specialist or team lead roles based on execution quality, ownership, and measurable client pipeline outcomes.',
  },
  {
    id: 'experimentation',
    badge: 'Pillar 05 · Innovation',
    title: 'Structured Experimentation & Learning',
    description:
      'Test new buyer-intent triggers, programmatic ABM playbooks, and PQL telemetry workflows through regular peer reviews and workshops.',
  },
  {
    id: 'meaningful-impact',
    badge: 'Pillar 06 · Ownership',
    title: 'High-Trust Ownership With Real Revenue Impact',
    description:
      'Own initiatives that connect enterprise B2B software teams with verified buying committees ready for genuine sales conversations.',
  },
] as const;

export const CULTURE_GALLERY_SLOTS: readonly CultureGallerySlot[] = [
  {
    id: 'culture-collab',
    category: 'Team Collaboration',
    title: 'Buying Group & Strategy Workshops',
    description:
      'Demand strategists, data analysts, and creative leads collaborating around live ICP models and account-based campaign briefs.',
    placeholderLabel:
      '[Workplace Photo Placeholder 01 — Replace with team strategy session photo]',
  },
  {
    id: 'culture-learning',
    category: 'Learning & Craft',
    title: 'Engineering & Signal Architecture Reviews',
    description:
      'Regular peer knowledge shares covering PostgreSQL data pipelines, programmatic ABM activation, and first-party verification QA.',
    placeholderLabel:
      '[Workplace Photo Placeholder 02 — Replace with engineering/ops workshop photo]',
  },
  {
    id: 'culture-activities',
    category: 'Team Milestones',
    title: 'Milestone Celebrations & Team Offsites',
    description:
      'Celebrating quarterly pipeline milestones, new colleague welcomes, and collaborative wins across every department.',
    placeholderLabel:
      '[Workplace Photo Placeholder 03 — Replace with team celebration photo]',
  },
  {
    id: 'culture-workspace',
    category: 'Workspaces',
    title: 'Focused Hybrid & Studio Environments',
    description:
      'Purpose-built workstations and quiet collaborative zones supporting deep research, writing, and platform engineering.',
    placeholderLabel:
      '[Workplace Photo Placeholder 04 — Replace with office workspace photo]',
  },
] as const;

/**
 * Sample vacancy listings for DemandFlow Media.
 * Replace with approved active requisitions or connect to a live ATS/database feed.
 */
export const SAMPLE_JOB_OPENINGS: readonly JobOpening[] = [
  {
    id: 'job-sample-01',
    title: 'Full-Stack TypeScript Engineer [Sample Role]',
    department: 'Software Development',
    employmentType: 'Full-Time',
    location: 'Hybrid',
    experience: '2–5 years experience',
    shortDescription:
      'Architect scalable Next.js, TypeScript, and PostgreSQL signal-intelligence systems and CRM pipeline routing tools.',
    responsibilities: [
      'Develop modular frontend interfaces with React, Next.js App Router, and CSS Modules.',
      'Design parameterized SQL queries, REST endpoints, and reliable validation pipelines in Node.js.',
      'Collaborate closely with marketing and operations teams on platform reliability and observability.',
    ],
    qualifications: [
      'Strong proficiency in TypeScript, React/Next.js, and Express.js or Node.js services.',
      'Working knowledge of PostgreSQL relational modeling and native SQL.',
      'Commitment to automated testing, accessibility, and clean code quality.',
    ],
    isSampleVacancy: true,
  },
  {
    id: 'job-sample-02',
    title: 'B2B Demand Generation Specialist [Sample Role]',
    department: 'Digital Marketing',
    employmentType: 'Full-Time',
    location: 'Hybrid',
    experience: '2–4 years experience',
    shortDescription:
      'Run multi-channel Buying Group Marketing, programmatic ABM, and signal-triggered outreach for enterprise software clients.',
    responsibilities: [
      'Architect segmented audience targeting plans across target enterprise verticals.',
      'Monitor pacing, lead-acceptance quality, and campaign conversion metrics.',
      'Present transparent optimization updates to internal stakeholders and client partners.',
    ],
    qualifications: [
      'Hands-on B2B demand generation or performance marketing experience.',
      'Strong analytical fluency with funnel metrics, attribution, and ICP criteria.',
    ],
    isSampleVacancy: true,
  },
  {
    id: 'job-sample-03',
    title: 'Enterprise Business Development Executive [Sample Role]',
    department: 'Sales & Business Development',
    employmentType: 'Full-Time',
    location: 'On-Site',
    experience: '3–6 years experience',
    shortDescription:
      'Partner with B2B SaaS and enterprise revenue leaders replacing vanity MQLs with Intent-Qualified Account (IQA) pipeline.',
    responsibilities: [
      'Research high-fit B2B accounts and run consultative discovery calls with marketing leaders.',
      'Align DemandFlow Media capabilities to client lead-volume, region, and ICP goals.',
      'Maintain clean CRM opportunity hygiene and accurate pipeline forecasts.',
    ],
    qualifications: [
      'Demonstrated B2B consultative sales or agency business development track record.',
      'Clear executive communication and solution-oriented negotiation skills.',
    ],
    isSampleVacancy: true,
  },
  {
    id: 'job-sample-04',
    title: 'People Operations & Talent Coordinator [Sample Role]',
    department: 'Human Resources',
    employmentType: 'Full-Time',
    location: 'Hybrid',
    experience: '1–3 years experience',
    shortDescription:
      'Coordinate candidate screening, interview scheduling, onboarding workflows, and employee engagement programs.',
    responsibilities: [
      'Manage timely candidate communication across all six hiring stages.',
      'Partner with department leads to structure interview rubrics and onboarding plans.',
      'Support team learning initiatives and workplace culture activities.',
    ],
    qualifications: [
      'Experience in talent acquisition coordination or people operations.',
      'High attention to detail, empathy, and organized process follow-through.',
    ],
    isSampleVacancy: true,
  },
  {
    id: 'job-sample-05',
    title: 'Campaign Operations & QA Analyst [Sample Role]',
    department: 'Operations',
    employmentType: 'Full-Time',
    location: 'Remote',
    experience: '1–3 years experience',
    shortDescription:
      'Oversee campaign delivery workflows, data hygiene verification, and SLA compliance for B2B lead programs.',
    responsibilities: [
      'Audit lead deliverables against firmographic, role, and consent requirements.',
      'Maintain delivery schedules and troubleshoot operational bottlenecks early.',
      'Document repeatable QA checklists across active client engagements.',
    ],
    qualifications: [
      'Strong spreadsheet, data validation, and operational coordination skills.',
      'Experience with CRM or B2B marketing campaign operations is a plus.',
    ],
    isSampleVacancy: true,
  },
  {
    id: 'job-sample-06',
    title: 'B2B Editorial & Content Strategist [Sample Role]',
    department: 'Content & Creative',
    employmentType: 'Contract',
    location: 'Remote',
    experience: '2–5 years experience',
    shortDescription:
      'Craft authoritative whitepapers, email sequences, and B2B buyer guides engineered for executive readability.',
    responsibilities: [
      'Research B2B SaaS, demand generation, and revenue operations topics accurately.',
      'Produce clear long-form guides, campaign landing copy, and nurture messaging.',
      'Collaborate with design and marketing teams to maintain consistent brand tone.',
    ],
    qualifications: [
      'Portfolio of clear, research-backed B2B technology or marketing writing.',
      'Ability to translate complex product capabilities into business value.',
    ],
    isSampleVacancy: true,
  },
] as const;

export const JOB_CATEGORY_SUMMARIES: readonly JobCategorySummary[] = [
  {
    department: 'Software Development',
    tagline: 'Engineering & Platform Reliability',
    focusAreas: 'Next.js, TypeScript, Express APIs, PostgreSQL, QA automation',
  },
  {
    department: 'Digital Marketing',
    tagline: 'Demand & Multi-Channel Activation',
    focusAreas: 'ABM strategy, paid media, email nurture, content syndication',
  },
  {
    department: 'Sales & Business Development',
    tagline: 'Consultative Revenue Partnerships',
    focusAreas: 'Enterprise discovery, account strategy, client growth advisory',
  },
  {
    department: 'Human Resources',
    tagline: 'Talent & Workplace Culture',
    focusAreas: 'Recruitment workflows, onboarding, L&D coordination, engagement',
  },
  {
    department: 'Operations',
    tagline: 'Delivery Precision & Data QA',
    focusAreas: 'Lead verification, SLA tracking, reporting transparency, process ops',
  },
  {
    department: 'Content & Creative',
    tagline: 'Editorial Storytelling & Brand Craft',
    focusAreas: 'B2B copywriting, research assets, visual communication, UI craft',
  },
] as const;

export const HIRING_PROCESS_STAGES: readonly HiringStage[] = [
  {
    step: '01',
    title: 'Application Submission',
    summary:
      'Submit your profile and resume through our careers portal with your target role and experience.',
  },
  {
    step: '02',
    title: 'Resume Screening',
    summary:
      'Our recruitment team reviews your background, domain relevance, and alignment with team needs.',
  },
  {
    step: '03',
    title: 'Initial Interview',
    summary:
      'An introductory conversation covering your career interests, communication style, and role context.',
  },
  {
    step: '04',
    title: 'Technical / Department Interview',
    summary:
      'Deep-dive discussion or practical exercise with hiring managers from your target department.',
  },
  {
    step: '05',
    title: 'Final Evaluation',
    summary:
      'Leadership conversation focused on long-term growth expectations, values fit, and mutual clarity.',
  },
  {
    step: '06',
    title: 'Selection & Offer',
    summary:
      'Formal offer presentation, onboarding timeline alignment, and welcome into DemandFlow Media.',
  },
] as const;
