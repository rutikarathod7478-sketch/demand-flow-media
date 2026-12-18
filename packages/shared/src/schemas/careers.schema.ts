import { z } from 'zod';

export const CAREER_RESUME_MAX_BYTES = 2 * 1024 * 1024;

export const CAREER_RESUME_ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;

export const CAREER_RESUME_ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export const careerResumeSchema = z.object({
  fileName: z
    .string()
    .trim()
    .min(3)
    .max(255)
    .refine(
      (name) => {
        const lower = name.toLowerCase();
        return CAREER_RESUME_ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      },
      { message: 'Resume file must have a .pdf, .doc, or .docx extension.' },
    ),
  mimeType: z.enum(CAREER_RESUME_ALLOWED_MIME_TYPES),
  sizeBytes: z.number().int().min(1).max(CAREER_RESUME_MAX_BYTES),
  contentBase64: z
    .string()
    .trim()
    .min(4)
    .max(Math.ceil((CAREER_RESUME_MAX_BYTES * 4) / 3) + 64)
    .regex(/^[A-Za-z0-9+/=]+$/, 'Resume content must be valid base64 data.'),
});

export const createCareerApplicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[+0-9()\s-]+$/, 'Phone number contains invalid characters.'),
  position: z.string().trim().min(2).max(160),
  department: z.string().trim().min(2).max(100),
  totalExperience: z.string().trim().min(1).max(60),
  currentLocation: z.string().trim().min(2).max(120),
  linkedinUrl: z
    .string()
    .trim()
    .max(255)
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => {
        if (!val) return true;
        return /^https?:\/\/.+/.test(val);
      },
      { message: 'LinkedIn profile must be a valid http(s) URL.' },
    ),
  message: z.string().trim().min(10).max(2000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: 'Privacy policy consent is required before submitting your application.',
    }),
  }),
  resume: careerResumeSchema,
});

export type CareerResumeInput = z.infer<typeof careerResumeSchema>;
export type CreateCareerApplicationInput = z.infer<typeof createCareerApplicationSchema>;

export interface CareerApplicationReceipt {
  id: string;
  referenceCode: string;
  fullName: string;
  position: string;
  department: string;
  resumeFileName: string;
  submittedAt: string;
}
