import { getEnv } from './env.js';

export interface DatabasePoolConfig {
  connectionString: string;
  migrationConnectionString: string;
  min: number;
  max: number;
  idleTimeoutMillis: number;
  connectionTimeoutMillis: number;
  statementTimeoutMs: number;
  ssl: false | { rejectUnauthorized: boolean };
}

export function getDatabaseConfig(): DatabasePoolConfig {
  const env = getEnv();

  return {
    connectionString: env.resolvedDatabaseUrl,
    migrationConnectionString: env.resolvedMigrationDatabaseUrl,
    min: env.DB_POOL_MIN,
    max: env.DB_POOL_MAX,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    statementTimeoutMs: 15_000,
    ssl: env.DB_SSL ? { rejectUnauthorized: true } : false,
  };
}
