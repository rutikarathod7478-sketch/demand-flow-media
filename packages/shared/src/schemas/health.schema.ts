import { z } from 'zod';

export const deployColorSchema = z.enum(['blue', 'green']);

export const databaseProbeSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  latencyMs: z.number().nonnegative(),
  serverTime: z.string().optional(),
  error: z.string().optional(),
});

export const livenessPayloadSchema = z.object({
  status: z.literal('ok'),
  service: z.string().min(1),
  version: z.string().min(1),
  environment: z.string().min(1),
  deployColor: z.string().min(1),
  uptimeSeconds: z.number().nonnegative(),
});

export const readinessPayloadSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  service: z.string().min(1),
  version: z.string().min(1),
  environment: z.string().min(1),
  deployColor: z.string().min(1),
  checks: z.object({
    database: databaseProbeSchema,
  }),
});

export const pingQuerySchema = z.object({
  echo: z.string().trim().min(1).max(120).optional(),
});

export type PingQuery = z.infer<typeof pingQuerySchema>;
