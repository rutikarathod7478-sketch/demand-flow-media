import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { z } from 'zod';
import { deployColorSchema } from '@demandflow/shared';

const candidateEnvFiles = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), '../../.env'),
];

for (const envPath of candidateEnvFiles) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}

const booleanFromEnv = z
  .union([z.boolean(), z.enum(['true', 'false', '1', '0'])])
  .transform((val) => val === true || val === 'true' || val === '1');

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  APP_VERSION: z.string().min(1).default('0.1.0'),
  DEPLOY_COLOR: deployColorSchema.default('blue'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  API_HOST: z.string().min(1).default('0.0.0.0'),
  API_VERSION: z.string().min(1).default('v1'),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900_000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(100),
  TRUST_PROXY: booleanFromEnv.default(true),
  DATABASE_URL: z.string().url().optional(),
  MIGRATION_DATABASE_URL: z.string().url().optional(),
  POSTGRES_HOST: z.string().min(1).default('localhost'),
  POSTGRES_PORT: z.coerce.number().int().min(1).max(65535).default(5432),
  POSTGRES_DB: z.string().min(1).default('demandflow'),
  DB_APP_USER: z.string().min(1).default('demandflow_app'),
  DB_APP_PASSWORD: z.string().optional(),
  DB_MIGRATOR_USER: z.string().min(1).default('demandflow_migrator'),
  DB_MIGRATOR_PASSWORD: z.string().optional(),
  DB_POOL_MIN: z.coerce.number().int().min(0).max(100).default(2),
  DB_POOL_MAX: z.coerce.number().int().min(1).max(200).default(10),
  DB_SSL: booleanFromEnv.default(false),
});

export type AppEnv = z.infer<typeof envSchema> & {
  resolvedDatabaseUrl: string;
  resolvedMigrationDatabaseUrl: string;
  corsOrigins: string[];
};

function buildPostgresUrl(
  user: string,
  password: string,
  host: string,
  port: number,
  db: string,
): string {
  const encodedUser = encodeURIComponent(user);
  const encodedPass = encodeURIComponent(password);
  return `postgresql://${encodedUser}:${encodedPass}@${host}:${port}/${db}`;
}

export function loadEnv(rawEnv: NodeJS.ProcessEnv = process.env): AppEnv {
  const parsed = envSchema.safeParse(rawEnv);

  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid API environment configuration: ${formatted}`);
  }

  const data = parsed.data;

  let resolvedDatabaseUrl = data.DATABASE_URL;
  if (!resolvedDatabaseUrl) {
    if (!data.DB_APP_PASSWORD) {
      throw new Error(
        'Database configuration incomplete: provide DATABASE_URL or DB_APP_PASSWORD.',
      );
    }
    resolvedDatabaseUrl = buildPostgresUrl(
      data.DB_APP_USER,
      data.DB_APP_PASSWORD,
      data.POSTGRES_HOST,
      data.POSTGRES_PORT,
      data.POSTGRES_DB,
    );
  }

  let resolvedMigrationDatabaseUrl = data.MIGRATION_DATABASE_URL;
  if (!resolvedMigrationDatabaseUrl) {
    if (data.DB_MIGRATOR_PASSWORD) {
      resolvedMigrationDatabaseUrl = buildPostgresUrl(
        data.DB_MIGRATOR_USER,
        data.DB_MIGRATOR_PASSWORD,
        data.POSTGRES_HOST,
        data.POSTGRES_PORT,
        data.POSTGRES_DB,
      );
    } else {
      resolvedMigrationDatabaseUrl = resolvedDatabaseUrl;
    }
  }

  if (data.DB_POOL_MIN > data.DB_POOL_MAX) {
    throw new Error('DB_POOL_MIN cannot exceed DB_POOL_MAX.');
  }

  const corsOrigins = data.CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    ...data,
    resolvedDatabaseUrl,
    resolvedMigrationDatabaseUrl,
    corsOrigins,
  };
}

let cachedEnv: AppEnv | null = null;

export function getEnv(): AppEnv {
  if (!cachedEnv) {
    cachedEnv = loadEnv();
  }
  return cachedEnv;
}
