import { z } from 'zod';

export const CONTACT_SERVICES = [
  'Account-Based Marketing',
  'Email Marketing',
  'Content Syndication',
  'B2B Lead Generation',
  'Demand Generation',
  'Other',
] as const;

export type ContactServiceOption = (typeof CONTACT_SERVICES)[number];

export const createContactEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  businessEmail: z.string().trim().email().max(180),
  companyName: z.string().trim().min(2).max(160),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[+0-9()\s-]+$/, 'Phone number contains invalid characters.'),
  jobTitle: z.string().trim().min(2).max(120),
  industry: z.string().trim().min(2).max(120),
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
