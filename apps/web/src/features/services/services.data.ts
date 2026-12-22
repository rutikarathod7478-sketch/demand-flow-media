export interface ServiceOfferingDetail {
  id: string;
  tag: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export type QualificationStageId = 'mql' | 'hql' | 'bant' | 'sql' | 'appointment';

export interface StageServiceLink {
  label: string;
  anchorId?: string;
}

export interface QualificationStageConfig {
  id: QualificationStageId;
  stageNumber: string;
  stageBadge: string;
  code: string;
  title: string;
  shortLabel: string;
  summary: string;
  focusPoint: string;
  services: readonly StageServiceLink[];
  deliverables: readonly string[];
  /** Vertical focal center (%) along the unbroken continuous glass hourglass */
  funnelFocusPercent: number;
}

export const QUALIFICATION_STAGES: readonly QualificationStageConfig[] = [
  {
    id: 'mql',
    stageNumber: '01',
    stageBadge: 'Stage 01 – Reach',
    code: 'MQL',
    title: 'Marketing Qualified Leads',
    shortLabel: 'Audience Discovery & Reach',
    summary:
      'Attract in-market decision-makers with consent-aligned outreach, technical content distribution, and targeted B2B engagement across key buying cohorts.',
    focusPoint: 'Top Intake Chamber — Broad ICP signal capture & engagement filtering',
    services: [
      { label: 'Email Marketing', anchorId: 'email-marketing' },
      { label: 'Content Syndication', anchorId: 'content-syndication' },
      { label: 'Webinar Services' },
    ],
    deliverables: [
      'Firmographic & job-function audience targeting',
      'Whitepaper, benchmark, and webinar syndication',
      'Verified opt-in contact capture & hygiene checks',
    ],
    funnelFocusPercent: 27,
  },
  {
    id: 'hql',
    stageNumber: '02',
    stageBadge: 'Stage 02 – Engage',
    code: 'HQL',
    title: 'High-Quality Leads',
    shortLabel: 'Deepening Buyer Engagement',
    summary:
      'Transform initial prospects into verified, high-relevance opportunities through multi-point contact validation and behavior-driven nurturing.',
    focusPoint: 'Upper Refinement Zone — Progressive profiling & multi-touch nurture',
    services: [
      { label: 'B2B Lead Generation', anchorId: 'b2b-lead-generation' },
      { label: 'Lead Nurturing', anchorId: 'lead-nurturing' },
      { label: 'HQL Services' },
    ],
    deliverables: [
      'Role seniority and buying-committee validation',
      'Multi-touch content journeys tailored by persona',
      'Suppression-clean, CRM-ready prospect enrichment',
    ],
    funnelFocusPercent: 40,
  },
  {
    id: 'bant',
    stageNumber: '03',
    stageBadge: 'Stage 03 – Qualify',
    code: 'BANT',
    title: 'Qualification Framework',
    shortLabel: 'Structured Readiness Verification',
    summary:
      'Verify true commercial readiness across Budget, Authority, Need, and Timeline before accounts enter active sales pipeline orchestration.',
    focusPoint: 'Narrow Qualification Waist — Strict 4-pillar readiness checkpoint',
    services: [
      { label: 'Account-Based Marketing (ABM)', anchorId: 'abm' },
      { label: 'Account-Based Experience (ABX)' },
      { label: 'BANT Verification' },
    ],
    deliverables: [
      'Confirmed Budget, Authority, Need & Timeline signals',
      'Coordinated buying-group ABM & ABX touchpoints',
      'Documented qualification notes attached to every record',
    ],
    funnelFocusPercent: 53,
  },
  {
    id: 'sql',
    stageNumber: '04',
    stageBadge: 'Stage 04 – Convert',
    code: 'SQL',
    title: 'Sales Qualified Leads',
    shortLabel: 'Sales-Ready Pipeline Conversion',
    summary:
      'Deliver verified, sales-ready prospects aligned to agreed SAL criteria with full intent context, account research, and transparent pacing metrics.',
    focusPoint: 'Lower Expansion Chamber — Revenue-ready pipeline acceleration',
    services: [
      { label: 'Demand Generation', anchorId: 'demand-generation' },
      { label: 'SQL Services' },
      { label: 'Full-Funnel Demand' },
    ],
    deliverables: [
      'Clear SAL handoff thresholds aligned with RevOps & SDRs',
      'Full engagement history & intent signal attribution',
      'Predictable pacing and QA-verified conversion volume',
    ],
    funnelFocusPercent: 66,
  },
  {
    id: 'appointment',
    stageNumber: '05',
    stageBadge: 'Stage 05 – Meet',
    code: 'Appointment',
    title: 'Qualified Sales Meeting',
    shortLabel: 'Executive Calendar Conversion',
    summary:
      'Convert high-intent, pre-qualified stakeholders into confirmed executive discovery calls directly on your sales team’s calendar.',
    focusPoint: 'Base Delivery Chamber — Confirmed meetings & measurable business growth',
    services: [
      { label: 'Appointment Generation', anchorId: 'appointment-generation' },
      { label: 'Executive Discovery Booking' },
    ],
    deliverables: [
      'Pre-briefed, calendar-confirmed decision-maker meetings',
      'Calendar synchronization with AE availability windows',
      'High attendance assurance and pre-call context briefs',
    ],
    funnelFocusPercent: 79,
  },
] as const;

export const DEMANDFLOW_SERVICES: readonly ServiceOfferingDetail[] = [
  {
    id: 'abm',
    tag: 'Precision Account Engagement',
    title: 'Account-Based Marketing (ABM)',
    description:
      'Coordinated multi-touch programs targeting high-value enterprise accounts and buying committees across technical, financial, and executive stakeholders.',
    deliverables: [
      'Ideal Customer Profile (ICP) & buying-committee mapping',
      'Account-specific messaging and multi-channel touchpoints',
      'Intent monitoring and sales-aligned account engagement reporting',
    ],
  },
  {
    id: 'email-marketing',
    tag: 'Lifecycle & Executive Nurture',
    title: 'Email Marketing',
    description:
      'Deliverability-focused, consent-aligned B2B email marketing campaigns designed to educate decision-makers and convert interest into scheduled pipeline conversations.',
    deliverables: [
      'Segmented buyer-role nurture sequences and behavioral triggers',
      'Executive-ready copywriting and A/B subject optimization',
      'Engagement tracking covering opens, replies, and qualified meetings',
    ],
  },
  {
    id: 'content-syndication',
    tag: 'High-Relevance Audience Distribution',
    title: 'Content Syndication',
    description:
      'Extend the reach of your whitepapers, research benchmarks, and technical guides across verified B2B audiences actively researching your solution category.',
    deliverables: [
      'Firmographic, seniority, and job-function audience filtering',
      'Multi-touch content distribution and intent verification',
      'Structured lead delivery formatted for CRM ingestion',
    ],
  },
  {
    id: 'b2b-lead-generation',
    tag: 'Quality-Verified Acquisition',
    title: 'B2B Lead Generation',
    description:
      'Structured B2B lead generation focused on verified decision-maker accuracy, role relevance, and opt-in compliance rather than unvetted volume.',
    deliverables: [
      'Multi-point firmographic and contact verification checks',
      'Strict adherence to agreed campaign qualification criteria',
      'Transparent pacing updates and quality-assurance audit trails',
    ],
  },
  {
    id: 'demand-generation',
    tag: 'Full-Funnel Revenue Growth',
    title: 'Demand Generation',
    description:
      'Integrated full-funnel B2B demand generation combining audience intelligence, content activation, and multi-channel engagement for predictable sales pipeline.',
    deliverables: [
      'End-to-end funnel architecture from awareness to sales handoff',
      'Synchronized ABM, email, and content syndication execution',
      'Pipeline contribution visibility built for marketing and RevOps teams',
    ],
  },
  {
    id: 'lead-nurturing',
    tag: 'Conversion Acceleration',
    title: 'Lead Nurturing',
    description:
      'Multi-stage B2B lead nurturing programs designed to keep prospects engaged across long enterprise buying cycles until decision-makers are ready for sales outreach.',
    deliverables: [
      'Behavior-triggered educational follow-up sequences by buyer persona',
      'Progressive profiling and intent readiness scoring across touchpoints',
      'Warm handoff timing aligned directly with SDR & AE pipelines',
    ],
  },
] as const;

export interface ServiceCatalogItem {
  slug: string;
  title: string;
  description: string;
}

export interface ServiceCatalogGroup {
  id: string;
  kicker: string;
  title: string;
  description: string;
  services: readonly ServiceCatalogItem[];
}

export const SERVICE_CATALOG_GROUPS: readonly ServiceCatalogGroup[] = [
  {
    id: 'pipeline-services',
    kicker: 'Pipeline Services',
    title: 'Pipeline Services',
    description:
      'Find the accounts in market, start the right conversations, and deliver opportunities your sales team has agreed to work.',
    services: [
      {
        slug: 'iqa',
        title: 'IQA Identification & Intent Mapping',
        description:
          'We find accounts in active research and map who is involved, before a form is ever filled. Every Intent-Qualified Account is checked against your ICP and buying committee.',
      },
      {
        slug: 'pql',
        title: 'PQL Capture for Product-Led Motions',
        description:
          'We turn product usage into sales-ready context by combining it with account fit and intent.',
      },
      {
        slug: 'sbo',
        title: 'Signal-Based Outbound & Executive Appointment Setting',
        description:
          'We contact decision-makers when their account shows a relevant change, and we open the conversation with that reason.',
      },
      {
        slug: 'sal',
        title: 'SAL Handoff & Pipeline Delivery',
        description:
          'We agree with your team what a sales-accepted lead means, then deliver every qualified account with its full context.',
      },
    ],
  },
  {
    id: 'programs',
    kicker: 'Programs',
    title: 'Programs',
    description:
      'Plan and run one motion across the whole buying committee, from first research to the sales conversation.',
    services: [
      {
        slug: 'buying-group-marketing-programmatic-abm',
        title: 'Buying Group Marketing + Programmatic ABM',
        description:
          'We reach every role in the committee across display, LinkedIn, retargeting and native media, for 100 to 1,000 accounts at a time.',
      },
      {
        slug: 'full-funnel-signal-program',
        title: 'Full-Funnel Signal Programs',
        description:
          'One plan, one set of accounts and one view of pipeline, from the first signal to a sales-accepted opportunity.',
      },
      {
        slug: 'buying-group-experience-abx',
        title: 'Buying Group Experience',
        description:
          'A journey for each role, across your site, your content and your sales follow-up.',
      },
      {
        slug: 'signal-triggered-nurture',
        title: 'Signal-Triggered Nurture',
        description:
          'Follow-up that responds to what an account does, not a fixed drip calendar.',
      },
    ],
  },
  {
    id: 'channels-data',
    kicker: 'Channels & Data',
    title: 'Channels & Data',
    description:
      'Reach the committee through the right channel, on data your team can trust.',
    services: [
      {
        slug: 'prospect-data-verification',
        title: 'Verified Prospect Data & Buying Group Enrichment',
        description:
          'Verified committee maps with direct-dial and email checks, role labels and a check date on every record.',
      },
      {
        slug: 'signal-triggered-email-outreach',
        title: 'Signal-Triggered Email Outreach',
        description:
          'Short, role-specific messages tied to a real signal, with consent and suppression managed for each market.',
      },
      {
        slug: 'webinar-event-attendance',
        title: 'Webinar & Event Attendance',
        description:
          'Executives from in-market accounts in your room, and an attendee record your sales team can use.',
      },
      {
        slug: 'crm-data-health',
        title: 'Contact Data Health',
        description:
          'Verification, enrichment and cleanup of the contact data your team works from.',
      },
    ],
  },
] as const;

export const SIGNAL_FIRST_POINTS: readonly { title: string; copy: string }[] = [
  {
    title: 'Start with the account, not the form.',
    copy: 'We find accounts that are researching your category now and check them against your ICP.',
  },
  {
    title: 'Work with the whole committee.',
    copy: 'Deals involve several stakeholders, so we map and reach every role, not one contact.',
  },
  {
    title: 'Hand over what sales agreed to work.',
    copy: 'We agree acceptance criteria first and deliver accounts with the signal and context attached.',
  },
  {
    title: 'Measure pipeline, not activity.',
    copy: 'We report on sales acceptance, meetings, opportunities and pipeline velocity.',
  },
] as const;

export const SERVICE_FIT_STEPS: readonly { step: string; copy: string }[] = [
  {
    step: 'Find',
    copy: 'Start with IQA Identification & Intent Mapping or PQL Capture to see who is in market.',
  },
  {
    step: 'Engage',
    copy: 'Add Buying Group Marketing, outbound, email or events to reach the committee.',
  },
  {
    step: 'Deliver',
    copy: 'Use SAL Handoff & Pipeline Delivery so sales receives what it agreed to work.',
  },
  {
    step: 'Maintain',
    copy: 'Keep Verified Prospect Data and Contact Data Health running so the data stays reliable.',
  },
] as const;

export const CLIENT_SEGMENTS: readonly { title: string; copy: string }[] = [
  {
    title: 'Enterprise teams.',
    copy: 'Large target lists, many stakeholders per deal and several teams to coordinate. We bring committee mapping, programmatic reach and one shared view of pipeline.',
  },
  {
    title: 'SMB teams.',
    copy: 'Limited sales capacity and no room for wasted calls. We focus your reps on the accounts most likely to move, without adding headcount.',
  },
] as const;

export const SERVICES_TESTIMONIALS: readonly { quote: string; attribution: string }[] = [
  {
    quote:
      'DemandFlow Media reached our buying groups the moment they started researching, not weeks later when a form fill came in. Our pipeline moved faster and we could see why.',
    attribution: 'VP, Demand Generation, Enterprise ERP Software Provider',
  },
  {
    quote:
      'Our reps stopped chasing form fills. Every IQA arrives with the signal attached, so every first call has a reason behind it.',
    attribution: 'Manager, Lead Generation, SMB HRMS Software Provider',
  },
] as const;

export const SERVICES_FAQ_ITEMS: readonly { question: string; answer: string }[] = [
  {
    question: 'Which service should we start with?',
    answer:
      'Start where the gap is biggest. If sales is chasing weak leads, begin with IQA Identification & Intent Mapping. If handoffs are the problem, begin with SAL Handoff & Pipeline Delivery. A signal audit helps you decide.',
  },
  {
    question: 'Do you work with SMB teams as well as enterprise?',
    answer:
      'Yes. We have served enterprise clients since 2020, and signal-based targeting helps smaller sales teams focus on the accounts most likely to buy.',
  },
  {
    question: 'Can we combine services?',
    answer:
      'Yes. Many programs combine two or three services, such as IQA, Buying Group Marketing and SAL Handoff.',
  },
  {
    question: 'Which regions do you cover?',
    answer:
      'We support revenue teams across the US, Canada, EMEA and APAC, and our audience data covers 105+ countries and territories.',
  },
] as const;
