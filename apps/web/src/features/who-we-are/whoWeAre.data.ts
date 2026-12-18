export interface CompanyFoundationSlot {
  id: string;
  phaseLabel: string;
  periodTag: string;
  title: string;
  summary: string;
}

export interface RevenueCapabilityItem {
  code: string;
  badge: string;
  title: string;
  description: string;
}

export interface InShortServiceItem {
  code: string;
  anchor: string;
  title: string;
  summary: string;
}

export interface TeamMemberSlot {
  id: string;
  slotLabel: string;
  namePlaceholder: string;
  designationPlaceholder: string;
  bioPlaceholder: string;
  isPlaceholder: boolean;
}

export const COMPANY_FOUNDATION_ITEMS: readonly CompanyFoundationSlot[] = [
  {
    id: 'foundation-01',
    phaseLabel: 'Foundation 01',
    periodTag: 'First-Party Infrastructure',
    title: 'Built on Signal Intelligence, Not Rented Lists',
    summary:
      'We operate our own first-party verification pipelines across 80.2M+ professionals and 25.1M+ target accounts instead of reselling stale third-party spreadsheets.',
  },
  {
    id: 'foundation-02',
    phaseLabel: 'Foundation 02',
    periodTag: 'Buying Group Focus',
    title: 'Multi-Stakeholder Coverage From First Touch',
    summary:
      'Enterprise buying committees involve six to ten decision-makers. Our workflows engage economic buyers, technical evaluators, champions, and blockers together.',
  },
  {
    id: 'foundation-03',
    phaseLabel: 'Foundation 03',
    periodTag: 'Revenue Alignment',
    title: 'Agreed SAL Standards With Native CRM Delivery',
    summary:
      'Every Intent-Qualified Account and Product-Qualified Lead enters Salesforce, HubSpot, or your API endpoint with agreed Sales Accepted Lead criteria attached.',
  },
] as const;

export const REVENUE_ENGINEERING_CAPABILITIES: readonly RevenueCapabilityItem[] = [
  {
    code: '01',
    badge: 'Signal Science',
    title: 'Intent Signal Ingestion & IQA Scoring',
    description:
      'Monitor pricing research, competitor comparisons, hiring surges, and technographic shifts scored continuously by recency, velocity, and ICP fit.',
  },
  {
    code: '02',
    badge: 'Data Infrastructure',
    title: 'Multi-Pass First-Party Enrichment',
    description:
      'Proprietary verification pipelines validate direct dials, deliverable emails, and exact committee roles across 80.2M+ business professionals.',
  },
  {
    code: '03',
    badge: 'Programmatic ABM',
    title: 'Buying Group Activation Engine',
    description:
      'Deploy role-specific messaging across display, LinkedIn, retargeting, and native channels spanning 100 to 1,000 target accounts without adding SDR headcount.',
  },
  {
    code: '04',
    badge: 'Product Telemetry',
    title: 'Product-Qualified Lead (PQL) Capture',
    description:
      'Track activation milestones, teammate invites, and premium trial behavior layered onto account-level intent for product-led revenue teams.',
  },
  {
    code: '05',
    badge: 'CRM Integration',
    title: 'Native CRM & API Delivery',
    description:
      'Route verified opportunities directly into Salesforce, HubSpot, or custom endpoints with full signal provenance and zero manual CSV handoffs.',
  },
  {
    code: '06',
    badge: 'Global Intelligence',
    title: 'Coverage Across 105+ Countries',
    description:
      'Continuously refreshed coverage spanning 25.1M+ enterprise accounts across 11 verticals, 37 priority markets, and 82% CXO/VP decision authority.',
  },
] as const;

export const IN_SHORT_SERVICES: readonly InShortServiceItem[] = [
  {
    code: '01',
    anchor: 'abm',
    title: 'IQA Identification & Intent Mapping',
    summary:
      'Identify Intent-Qualified Accounts from pricing, competitor, tech-stack, and hiring signals validated against your ICP.',
  },
  {
    code: '02',
    anchor: 'email-marketing',
    title: 'Buying Group Marketing + Programmatic ABM',
    summary:
      'Engage every committee stakeholder across 100 to 1,000 accounts with role-specific display, LinkedIn, native, and retargeting.',
  },
  {
    code: '03',
    anchor: 'content-syndication',
    title: 'Signal-Based Outbound & Executive Appointment Setting',
    summary:
      'Trigger executive outreach only when layered signals confirm active buying readiness and book qualified meetings.',
  },
  {
    code: '04',
    anchor: 'b2b-lead-generation',
    title: 'Verified Prospect Data & Buying Group Enrichment',
    summary:
      'Multi-pass first-party direct-dial and email verification carrying working contacts, committee roles, and intent context.',
  },
  {
    code: '05',
    anchor: 'demand-generation',
    title: 'PQL Capture for Product-Led Motions',
    summary:
      'Detect activation milestones, team invites, and premium usage layered with intent signals and usage context for sales.',
  },
  {
    code: '06',
    anchor: 'lead-nurturing',
    title: 'SAL Handoff & CRM Pipeline Delivery',
    summary:
      'Agree on Sales Accepted Lead criteria up front and deliver every qualified account through a single native CRM path.',
  },
] as const;

export const TEAM_MEMBER_SLOTS: readonly TeamMemberSlot[] = [
  {
    id: 'team-01',
    slotLabel: 'Leadership Profile Slot 01',
    namePlaceholder: '[Executive Name Placeholder]',
    designationPlaceholder: '[Founder / Managing Director Placeholder]',
    bioPlaceholder:
      '[Biography Placeholder — Replace with verified executive background in signal-based B2B demand generation and enterprise growth.]',
    isPlaceholder: true,
  },
  {
    id: 'team-02',
    slotLabel: 'Leadership Profile Slot 02',
    namePlaceholder: '[Executive Name Placeholder]',
    designationPlaceholder: '[Head of Revenue Engineering & Strategy Placeholder]',
    bioPlaceholder:
      '[Biography Placeholder — Replace with verified leadership experience across Buying Group Marketing, programmatic ABM, and IQA scoring.]',
    isPlaceholder: true,
  },
  {
    id: 'team-03',
    slotLabel: 'Leadership Profile Slot 03',
    namePlaceholder: '[Executive Name Placeholder]',
    designationPlaceholder: '[Director of Data Verification & SAL Delivery Placeholder]',
    bioPlaceholder:
      '[Biography Placeholder — Replace with verified background covering multi-pass enrichment, CRM integrations, and pipeline QA governance.]',
    isPlaceholder: true,
  },
] as const;
