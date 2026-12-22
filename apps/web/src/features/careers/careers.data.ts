export const CAREER_DEPARTMENTS = [
  'Data and Research',
  'Demand Generation & Campaign Operations',
  'Outbound & Appointment Setting',
  'Sales & Account Management',
  'Content & Marketing',
  'Compliance & Data Protection',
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

export interface HiringAreaItem {
  id: string;
  title: string;
  description: string;
}

export interface HiringStage {
  step: string;
  title: string;
  summary: string;
}

export interface LookForItem {
  id: string;
  title: string;
  description: string;
}

export interface CareersFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHY_WORK_WITH_US_ITEMS: readonly WhyWorkPillar[] = [
  {
    id: 'real-problems',
    badge: 'Why work with us',
    title: 'Real problems, real numbers.',
    description:
      'You will work on pipeline, acceptance rates and meetings, not vanity metrics.',
  },
  {
    id: 'plain-talk',
    badge: 'Why work with us',
    title: 'Plain talk.',
    description:
      'We write and speak in short, clear sentences, with clients and with each other.',
  },
  {
    id: 'wide-range',
    badge: 'Why work with us',
    title: 'A wide range of work.',
    description:
      'Data, outbound, programs, content and compliance sit close together, so you see how the whole motion fits.',
  },
  {
    id: 'global-clients',
    badge: 'Why work with us',
    title: 'Global clients.',
    description:
      'We support revenue teams across the US, Canada, EMEA and APAC.',
  },
] as const;

/**
 * Placeholder vacancies are intentionally empty — real openings are managed
 * through the CMS career positions feed. The application form position
 * datalist falls back to this list when no roles are published.
 */
export const SAMPLE_JOB_OPENINGS: readonly JobOpening[] = [] as const;

export const HIRING_AREAS: readonly HiringAreaItem[] = [
  {
    id: 'area-data',
    title: 'Data and research',
    description: 'Verification, enrichment and signal analysis.',
  },
  {
    id: 'area-demand-gen',
    title: 'Demand generation and campaign operations',
    description: 'Programs, ABM, email and events.',
  },
  {
    id: 'area-outbound',
    title: 'Outbound and appointment setting',
    description: 'Signal-based outreach to executives.',
  },
  {
    id: 'area-sales',
    title: 'Sales and account management',
    description: 'Working with enterprise and SMB revenue teams.',
  },
  {
    id: 'area-content',
    title: 'Content and marketing',
    description: 'Web, blog, case studies and campaigns.',
  },
  {
    id: 'area-compliance',
    title: 'Compliance and data protection',
    description: 'Consent, suppression and privacy requests.',
  },
] as const;

export const HIRING_PROCESS_STAGES: readonly HiringStage[] = [
  {
    step: '01',
    title: 'Apply.',
    summary:
      'Send your resume to hr@demandflowmedia.com or use the form on this page.',
  },
  {
    step: '02',
    title: 'Introduction.',
    summary: 'A short call to talk about your experience and what you want to work on.',
  },
  {
    step: '03',
    title: 'Work sample.',
    summary: 'A short, practical task related to the role.',
  },
  {
    step: '04',
    title: 'Team conversation.',
    summary: 'You meet the people you would work with.',
  },
  {
    step: '05',
    title: 'Offer.',
    summary:
      'We confirm the role, the terms and the start date in writing.',
  },
] as const;

export const WHAT_WE_LOOK_FOR: readonly LookForItem[] = [
  {
    id: 'look-accuracy',
    title: 'Accuracy',
    description: 'You check your work and care about the details.',
  },
  {
    id: 'look-writing',
    title: 'Clear writing',
    description: 'You can explain a complex idea in a few plain sentences.',
  },
  {
    id: 'look-ownership',
    title: 'Ownership',
    description: 'You follow a task through to the result.',
  },
  {
    id: 'look-curiosity',
    title: 'Curiosity',
    description: 'You want to know why a buyer acts the way they do.',
  },
] as const;

export const EQUAL_OPPORTUNITY_COPY =
  'DemandFlow Media welcomes applications from everyone and makes hiring decisions on skills and fit for the role. We use applicant details only for hiring and keep them as described in our Privacy Policy.';

export const CAREERS_FAQ_ITEMS: readonly CareersFaqItem[] = [
  {
    id: 'careers-remote',
    question: 'Do you hire remotely?',
    answer:
      'Location and remote options are listed on each role. Editor note: confirm the policy before publishing.',
  },
  {
    id: 'careers-process',
    question: 'What is the hiring process?',
    answer: 'See the steps above. We aim to reply to every application.',
  },
  {
    id: 'careers-no-role',
    question: 'Can I apply if there is no open role?',
    answer:
      'Yes. Send your resume to hr@demandflowmedia.com and tell us which team you would like to join.',
  },
] as const;
