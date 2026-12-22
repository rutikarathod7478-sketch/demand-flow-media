export interface NavItem {
  label: string;
  href: string;
}

export interface ServicesDropdownItem {
  label: string;
  subtitle: string;
  href: string;
}

export interface ServicesDropdownGroup {
  id: 'pipeline' | 'programs' | 'channels-data';
  title: string;
  items: readonly ServicesDropdownItem[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Who We Are', href: '/who-we-are' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact-us' },
] as const;

export const SERVICES_DROPDOWN_GROUPS: readonly ServicesDropdownGroup[] = [
  {
    id: 'pipeline',
    title: 'Pipeline',
    items: [
      {
        label: 'IQA',
        subtitle: 'Intent-Qualified Accounts',
        href: '/services/iqa',
      },
      {
        label: 'PQL',
        subtitle: 'Product-Qualified Leads',
        href: '/services/pql',
      },
      {
        label: 'SBO',
        subtitle: 'Signal-Based Outbound',
        href: '/services/sbo',
      },
      {
        label: 'SAL',
        subtitle: 'Sales Accepted Leads',
        href: '/services/sal',
      },
    ],
  },
  {
    id: 'programs',
    title: 'Programs',
    items: [
      {
        label: 'Buying Group Marketing + Programmatic ABM',
        subtitle: 'Full-committee multi-channel reach',
        href: '/services/buying-group-marketing-programmatic-abm',
      },
      {
        label: 'Full-Funnel Signal Program',
        subtitle: 'Signal capture to CRM conversion',
        href: '/services/full-funnel-signal-program',
      },
      {
        label: 'Buying Group Experience – ABX',
        subtitle: 'Orchestrated account experiences',
        href: '/services/buying-group-experience-abx',
      },
      {
        label: 'Signal-Triggered Nurture',
        subtitle: 'Timed follow-up on buying triggers',
        href: '/services/signal-triggered-nurture',
      },
    ],
  },
  {
    id: 'channels-data',
    title: 'Channels & Data',
    items: [
      {
        label: 'Prospect Data Verification',
        subtitle: 'Multi-pass direct-dial & email QA',
        href: '/services/prospect-data-verification',
      },
      {
        label: 'Signal-Triggered Email Outreach',
        subtitle: 'Role-specific executive sequences',
        href: '/services/signal-triggered-email-outreach',
      },
      {
        label: 'Webinar & Event Attendance',
        subtitle: 'Verified high-intent buyer engagement',
        href: '/services/webinar-event-attendance',
      },
      {
        label: 'CRM Data Health',
        subtitle: 'Clean taxonomy, routing & sync',
        href: '/services/crm-data-health',
      },
    ],
  },
] as const;
