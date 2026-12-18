import { z } from 'zod';

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_PATH: z
    .string()
    .min(1)
    .default('/api/v1')
    .refine((val) => val.startsWith('/'), {
      message: 'NEXT_PUBLIC_API_BASE_PATH must start with "/"',
    }),
});

const serverEnvSchema = clientEnvSchema.extend({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_INTERNAL_URL: z.string().url().default('http://localhost:4000'),
  DEPLOY_COLOR: z.enum(['blue', 'green']).default('blue'),
});

export function getClientEnv() {
  const parsed = clientEnvSchema.safeParse({
    NEXT_PUBLIC_API_BASE_PATH: process.env.NEXT_PUBLIC_API_BASE_PATH,
  });

  if (!parsed.success) {
    throw new Error(`Invalid web client env: ${parsed.error.message}`);
  }

  return parsed.data;
}

export function getServerEnv() {
  if (typeof window !== 'undefined') {
    throw new Error('getServerEnv() cannot be called in a browser environment.');
  }

  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(`Invalid web server env: ${parsed.error.message}`);
  }

  return parsed.data;
}
