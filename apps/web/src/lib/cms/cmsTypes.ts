export type BlogStatus = 'published' | 'draft' | 'scheduled' | 'archived';

export interface CmsCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  createdAt: string;
}

export interface CmsAuthor {
  id: string;
  name: string;
  photo: string;
  email: string;
  shortBio: string;
  designation: string;
  createdAt: string;
}

export type MediaKind = 'image' | 'video' | 'doc';

export interface CmsMediaItem {
  id: string;
  name: string;
  url: string;
  kind: MediaKind;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

export interface CmsBlogSection {
  heading: string;
  paragraphs: string[];
}

export interface CmsBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categoryId: string;
  categoryName: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  authorPhoto?: string;
  status: BlogStatus;
  publishedAt: string;
  publishedLabel: string;
  scheduledFor?: string;
  readingTimeMinutes: number;
  featured: boolean;
  isSampleContent: boolean;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  sections: CmsBlogSection[];
  updatedAt: string;
}

export interface CmsNavItem {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface CmsServicesDropdownItem {
  label: string;
  subtitle: string;
  href: string;
}

export interface CmsServicesDropdownGroup {
  id: string;
  title: string;
  items: CmsServicesDropdownItem[];
}

export interface CmsLogoConfig {
  src: string;
  alt: string;
  href: string;
  width: number;
  height: number;
}

export interface CmsNavbarConfig {
  logo: CmsLogoConfig;
  items: CmsNavItem[];
  servicesDropdownGroups: CmsServicesDropdownGroup[];
}

export interface CmsFooterLink {
  id: string;
  label: string;
  href: string;
}

export interface CmsFooterSocial {
  id: string;
  platform: 'linkedin' | 'instagram' | 'x' | 'youtube' | 'custom';
  label: string;
  href: string;
}

export interface CmsFooterConfig {
  description: string;
  socials: CmsFooterSocial[];
  quickLinks: CmsFooterLink[];
  serviceLinks: CmsFooterLink[];
  contactEmail: string;
  contactEmailLabel: string;
  contactPhone: string;
  contactPhoneLabel: string;
  contactAddress: string;
  contactAddressLabel: string;
  copyrightText: string;
  legalLinks: CmsFooterLink[];
}

export type InboundLeadStatus =
  'new' | 'contacted' | 'qualified' | 'converted' | 'archived';

export interface CmsInboundLead {
  id: string;
  referenceCode: string;
  fullName: string;
  businessEmail: string;
  phone: string;
  companyName: string;
  country: string;
  serviceInterestedIn: string;
  monthlyBudget: string;
  referralSource: string;
  message: string;
  status: InboundLeadStatus;
  notes: string;
  submittedAt: string;
}

export type CareerPositionStatus = 'open' | 'draft' | 'closed';

export interface CmsCareerPosition {
  id: string;
  title: string;
  department: string;
  employmentType: 'Full-Time' | 'Contract' | 'Internship';
  location: 'Remote' | 'Hybrid' | 'On-Site';
  experience: string;
  shortDescription: string;
  responsibilities: string[];
  qualifications: string[];
  status: CareerPositionStatus;
  isSampleVacancy: boolean;
  updatedAt: string;
}

export interface CmsCareerApplication {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  totalExperience: string;
  currentLocation: string;
  linkedinUrl: string;
  message: string;
  resumeFileName: string;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'archived';
  submittedAt: string;
}

export interface CmsStoreState {
  blogs: CmsBlogPost[];
  categories: CmsCategory[];
  authors: CmsAuthor[];
  media: CmsMediaItem[];
  navbar: CmsNavbarConfig;
  footer: CmsFooterConfig;
  inboundLeads: CmsInboundLead[];
  careerPositions: CmsCareerPosition[];
  careerApplications: CmsCareerApplication[];
}
