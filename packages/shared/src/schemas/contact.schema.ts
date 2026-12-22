import { z } from 'zod';

export const CONTACT_SERVICES = [
  'IQA Identification & Intent Mapping',
  'PQL Capture for Product-Led Motions',
  'Signal-Based Outbound & Executive Appointment Setting',
  'SAL Handoff & Pipeline Delivery',
  'Buying Group Marketing + Programmatic ABM',
  'Full-Funnel Signal Programs',
  'Buying Group Experience',
  'Signal-Triggered Nurture',
  'Verified Prospect Data & Buying Group Enrichment',
  'Signal-Triggered Email Outreach',
  'Webinar & Event Attendance',
  'Contact Data Health',
  'Not sure yet',
] as const;

export const CONTACT_COMPANY_SIZES = [
  'Up to 200 employees',
  '201 to 1,000 employees',
  'More than 1,000 employees',
] as const;

export const CONTACT_REGIONS = [
  'US',
  'Canada',
  'EMEA',
  'APAC',
  'Other',
] as const;

export type ContactServiceOption = (typeof CONTACT_SERVICES)[number];

export const createContactEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  businessEmail: z.string().trim().email().max(180),
  companyName: z.string().trim().min(2).max(160),
  jobTitle: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+0-9()\s-]*$/, 'Phone number contains invalid characters.')
    .optional()
    .or(z.literal('')),
  companySize: z.string().trim().max(60).optional().or(z.literal('')),
  region: z.string().trim().max(60).optional().or(z.literal('')),
  industry: z.string().trim().max(120).optional().or(z.literal('')),
  serviceInterestedIn: z.enum(CONTACT_SERVICES),
  estimatedRequirement: z.string().trim().max(500).optional().or(z.literal('')),
  message: z.string().trim().min(10).max(2500),
});

export type CreateContactEnquiryInput = z.infer<typeof createContactEnquirySchema>;

export interface ContactEnquiryReceipt {
  id: string;
  referenceCode: string;
  fullName: string;
  companyName: string;
  serviceInterestedIn: ContactServiceOption;
  submittedAt: string;
}
