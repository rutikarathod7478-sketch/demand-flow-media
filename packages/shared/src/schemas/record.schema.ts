import { z } from 'zod';

export const recordStatusSchema = z.enum(['active', 'archived']);

export const createRecordSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      message: 'Slug must be lowercase alphanumeric with single hyphens',
    }),
  title: z.string().trim().min(1).max(160),
  payload: z
    .record(z.string().max(64), z.unknown())
    .default({})
    .refine((obj) => Object.keys(obj).length <= 50, {
      message: 'Payload cannot contain more than 50 keys',
    }),
});

export const recordIdParamSchema = z.object({
  id: z.string().uuid({ message: 'Record id must be a valid UUID' }),
});

export const listRecordsQuerySchema = z.object({
  status: recordStatusSchema.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;
export type RecordIdParam = z.infer<typeof recordIdParamSchema>;
export type ListRecordsQuery = z.infer<typeof listRecordsQuerySchema>;
