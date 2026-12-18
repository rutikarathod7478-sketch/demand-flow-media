import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';
import type { PoolTelemetryPayload } from '@demandflow/shared';
import { getDatabaseConfig } from '../config/database.js';
import { logger } from '../config/logger.js';

let pool: Pool | null = null;
let monitorTimer: NodeJS.Timeout | null = null;

interface PoolCounters {
  totalQueries: number;
  failedQueries: number;
  lastQueryLatencyMs: number | null;
  lastErrorAt: string | null;
  lastErrorMessage: string | null;
}

const counters: PoolCounters = {
  totalQueries: 0,
  failedQueries: 0,
  lastQueryLatencyMs: null,
  lastErrorAt: null,
  lastErrorMessage: null,
};

export function createDatabasePool(connectionString?: string): Pool {
  const dbConfig = getDatabaseConfig();

  const newPool = new Pool({
    connectionString: connectionString ?? dbConfig.connectionString,
    min: dbConfig.min,
    max: dbConfig.max,
    idleTimeoutMillis: dbConfig.idleTimeoutMillis,
    connectionTimeoutMillis: dbConfig.connectionTimeoutMillis,
    statement_timeout: dbConfig.statementTimeoutMs,
    ssl: dbConfig.ssl,
  });

  newPool.on('error', (err) => {
    counters.lastErrorAt = new Date().toISOString();
    counters.lastErrorMessage = err.message;
    logger.error({ err }, 'Unexpected error on idle PostgreSQL client');
  });

  newPool.on('connect', () => {
    logger.debug(
      { totalCount: newPool.totalCount, idleCount: newPool.idleCount },
      'PostgreSQL pool client connected',
    );
  });

  return newPool;
}

export function getPool(): Pool {
  if (!pool) {
    pool = createDatabasePool();
  }
  return pool;
}

export function getPoolMetrics(): PoolTelemetryPayload {
  const dbConfig = getDatabaseConfig();
  return {
    totalCount: pool?.totalCount ?? 0,
    idleCount: pool?.idleCount ?? 0,
    waitingCount: pool?.waitingCount ?? 0,
    maxConnections: dbConfig.max,
    totalQueries: counters.totalQueries,
    failedQueries: counters.failedQueries,
    lastQueryLatencyMs: counters.lastQueryLatencyMs,
  };
}

export function startPoolMonitor(intervalMs = 60_000): void {
  if (monitorTimer) return;
  monitorTimer = setInterval(() => {
    const metrics = getPoolMetrics();
    logger.info({ pool: metrics }, 'PostgreSQL pool monitor snapshot');
  }, intervalMs);
  monitorTimer.unref();
}

export function stopPoolMonitor(): void {
  if (monitorTimer) {
    clearInterval(monitorTimer);
    monitorTimer = null;
  }
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: readonly unknown[] = [],
): Promise<QueryResult<T>> {
  const startedAt = performance.now();
  counters.totalQueries += 1;

  try {
    const result = await getPool().query<T>(text, params as unknown[]);
    counters.lastQueryLatencyMs = Number((performance.now() - startedAt).toFixed(2));
    return result;
  } catch (error) {
    counters.failedQueries += 1;
    counters.lastQueryLatencyMs = Number((performance.now() - startedAt).toFixed(2));
    counters.lastErrorAt = new Date().toISOString();
    counters.lastErrorMessage =
      error instanceof Error ? error.message : 'Unknown query error';
    throw error;
  }
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      logger.error({ err: rollbackError }, 'Failed to rollback PostgreSQL transaction');
    }
    throw error;
  } finally {
    client.release();
  }
}

export async function verifyDatabaseConnection(): Promise<{
  serverTime: string;
  latencyMs: number;
}> {
  const startedAt = performance.now();
  const result = await query<{ server_time: Date }>('SELECT NOW() AS server_time');
  const latencyMs = Number((performance.now() - startedAt).toFixed(2));
  const row = result.rows[0];
  return {
    serverTime: row?.server_time
      ? new Date(row.server_time).toISOString()
      : new Date().toISOString(),
    latencyMs,
  };
}

export async function closePool(): Promise<void> {
  stopPoolMonitor();
  if (pool) {
    const activePool = pool;
    pool = null;
    await activePool.end();
    logger.info('PostgreSQL connection pool closed');
  }
}
