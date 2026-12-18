import type { LivenessPayload, ReadinessPayload } from '@demandflow/shared';
import { getEnv } from '../../config/env.js';
import { getPoolMetrics } from '../../database/pool.js';
import { executePingQuery, probeDatabase } from './health.repository.js';

export function getLivenessStatus(): LivenessPayload {
  const env = getEnv();
  return {
    status: 'ok',
    service: 'demandflow-api',
    version: env.APP_VERSION,
    environment: env.NODE_ENV,
    deployColor: env.DEPLOY_COLOR,
    uptimeSeconds: Number(process.uptime().toFixed(2)),
  };
}

export async function getReadinessStatus(): Promise<{
  ready: boolean;
  payload: ReadinessPayload;
}> {
  const env = getEnv();
  const dbProbe = await probeDatabase();

  const payload: ReadinessPayload = {
    status: dbProbe.ok ? 'ok' : 'down',
    service: 'demandflow-api',
    version: env.APP_VERSION,
    environment: env.NODE_ENV,
    deployColor: env.DEPLOY_COLOR,
    checks: {
      database: {
        status: dbProbe.ok ? 'ok' : 'down',
        latencyMs: dbProbe.latencyMs,
        pool: getPoolMetrics(),
        ...(dbProbe.serverTime ? { serverTime: dbProbe.serverTime } : {}),
        ...(dbProbe.error
          ? { error: env.NODE_ENV === 'production' ? 'unavailable' : dbProbe.error }
          : {}),
      },
    },
  };

  return { ready: dbProbe.ok, payload };
}

export async function getDatabasePing(echo?: string) {
  const env = getEnv();
  const dbResult = await executePingQuery(echo);
  return {
    service: 'demandflow-api',
    deployColor: env.DEPLOY_COLOR,
    database: dbResult,
  };
}
