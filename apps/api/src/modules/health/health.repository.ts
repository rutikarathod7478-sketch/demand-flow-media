import { query, verifyDatabaseConnection } from '../../database/pool.js';

export interface DatabaseHealthProbe {
  ok: boolean;
  latencyMs: number;
  serverTime?: string;
  error?: string;
}

export async function probeDatabase(): Promise<DatabaseHealthProbe> {
  const startedAt = performance.now();
  try {
    const result = await verifyDatabaseConnection();
    return {
      ok: true,
      latencyMs: result.latencyMs,
      serverTime: result.serverTime,
    };
  } catch (error) {
    const latencyMs = Number((performance.now() - startedAt).toFixed(2));
    return {
      ok: false,
      latencyMs,
      error: error instanceof Error ? error.message : 'Database connection error',
    };
  }
}

export async function executePingQuery(echo?: string): Promise<{
  echo: string | null;
  serverTime: string;
  foundationTablePresent: boolean;
}> {
  const result = await query<{
    echo_value: string | null;
    server_time: Date;
    has_app_metadata: boolean;
  }>(
    `SELECT
       $1::text AS echo_value,
       NOW() AS server_time,
       to_regclass('public.app_metadata') IS NOT NULL AS has_app_metadata`,
    [echo ?? null],
  );

  const row = result.rows[0];
  return {
    echo: row?.echo_value ?? null,
    serverTime: row?.server_time
      ? new Date(row.server_time).toISOString()
      : new Date().toISOString(),
    foundationTablePresent: Boolean(row?.has_app_metadata),
  };
}
