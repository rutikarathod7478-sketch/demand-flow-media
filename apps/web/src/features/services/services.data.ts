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
