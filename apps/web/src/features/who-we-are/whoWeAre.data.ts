export interface StoryStatItem {
  id: string;
  value: string;
  label: string;
}

export interface BeliefItem {
  code: string;
  title: string;
  copy: string;
}

export interface WorkAreaItem {
  code: string;
  badge: string;
  title: string;
  description: string;
}

export interface ClientWorkStep {
  code: string;
  title: string;
  copy: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  attribution: string;
}

export interface WhoWeAreFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHO_WE_ARE_FAQ_ITEMS: readonly WhoWeAreFaqItem[] = [
  {
    id: 'who-clients',
    question: 'Who do you work with?',
    answer:
      'Enterprise and SMB revenue teams, mostly in B2B technology and services. We work with sales leaders, demand generation teams and marketing leaders.',
  },
  {
    id: 'who-operating-since',
    question: 'How long have you been operating?',
    answer: 'We have been serving B2B revenue teams since 2020.',
  },
  {
    id: 'who-sell-lists',
    question: 'Do you sell lists?',
    answer:
      'No. We are not a list vendor. We map and verify the buying group at the accounts you choose, and we hand sales opportunities with the signal and context attached.',
  },
  {
    id: 'who-where',
    question: 'Where do you work?',
    answer:
      'We support teams across the US, Canada, EMEA and APAC, and our audience data covers 105+ countries and territories.',
  },
] as const;

export const BY_THE_NUMBERS_STATS: readonly StoryStatItem[] = [
  {
    id: 'stat-01',
    value: 'Since 2020',
    label: 'Serving B2B revenue teams, including enterprise clients',
  },
  {
    id: 'stat-02',
    value: '99.8%',
    label: 'Contact verification rate',
  },
  {
    id: 'stat-03',
    value: '$18M+',
    label: 'Verified pipeline delivered',
  },
  {
    id: 'stat-04',
    value: '105+',
    label: 'Countries and territories covered by our audience data',
  },
  {
    id: 'stat-05',
    value: '80.2M+',
    label: 'Verified business professionals with direct-dial phone and verified email reach',
  },
] as const;

export const WHAT_WE_BELIEVE: readonly BeliefItem[] = [
  {
    code: '01',
    title: 'Signals over forms.',
    copy: 'A form fill shows one person was curious. A signal shows an account is in market.',
  },
  {
    code: '02',
    title: 'Committees over contacts.',
    copy: 'Deals involve six to ten stakeholders, so we engage the committee, not one name.',
  },
  {
    code: '03',
    title: 'First-party data over rented lists.',
    copy: 'We run our own data infrastructure, and every record passes multi-pass verification.',
  },
  {
    code: '04',
    title: 'Pipeline over vanity metrics.',
    copy: 'We report on sales acceptance, meetings, opportunities and pipeline velocity, not opens and clicks.',
  },
] as const;

export const WHAT_WE_DO_AREAS: readonly WorkAreaItem[] = [
  {
    code: '01',
    badge: 'Pipeline',
    title: 'Pipeline Services',
    description: 'IQA identification, PQL capture, signal-based outbound and SAL handoff.',
  },
  {
    code: '02',
    badge: 'Programs & ABM',
    title: 'Programs',
    description:
      'Buying group marketing with programmatic ABM, full-funnel signal programs, buying group experience and signal-triggered nurture.',
  },
  {
    code: '03',
    badge: 'Data & Channels',
    title: 'Channels & Data',
    description:
      'Verified prospect data and enrichment, signal-triggered email, webinar and event attendance, and contact data health.',
  },
] as const;

export const HOW_WE_WORK_WITH_CLIENTS: readonly ClientWorkStep[] = [
  {
    code: '01',
    title: 'We start with a signal audit.',
    copy: 'We map signals across a sample of your accounts before you commit to anything.',
  },
  {
    code: '02',
    title: 'We agree the definitions first.',
    copy: 'Your ICP, your buying committee roles and your sales-accepted criteria are written down before we start.',
  },
  {
    code: '03',
    title: 'We report in plain numbers.',
    copy: 'Acceptance rate, meetings, opportunities and pipeline velocity, with the signal behind each result.',
  },
  {
    code: '04',
    title: 'We adjust as we learn.',
    copy: 'Accepted and rejected records both teach us something, and we use both.',
  },
] as const;

export const CLIENT_TESTIMONIALS: readonly ClientTestimonial[] = [
  {
    id: 'testimonial-01',
    quote:
      'Buying group mapping and programmatic ABM got us in front of every stakeholder in the account, not just the person who downloaded a whitepaper.',
    attribution: 'Director, Demand Generation, Enterprise ERP Software Provider',
  },
  {
    id: 'testimonial-02',
    quote:
      'We could not afford a manual ABM program. Programmatic reach across the whole buying group gave us enterprise-level coverage on a small-team budget.',
    attribution: 'Director, Demand Generation, SMB ERP Software Provider',
  },
] as const;
