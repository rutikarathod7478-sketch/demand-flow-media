import type { Server } from 'node:http';
import { createApp } from './app.js';
import { getEnv } from './config/env.js';
import { logger } from './config/logger.js';
import { runMigrations } from './database/migrator.js';
import {
  closePool,
  startPoolMonitor,
  verifyDatabaseConnection,
} from './database/pool.js';

async function bootstrap(): Promise<void> {
  const env = getEnv();
  const app = createApp();

  try {
    const dbCheck = await verifyDatabaseConnection();
    logger.info(
      { latencyMs: dbCheck.latencyMs, serverTime: dbCheck.serverTime },
      'Verified PostgreSQL connection pool on startup',
    );

    if (process.env.AUTO_RUN_MIGRATIONS === 'true') {
      const applied = await runMigrations();
      logger.info(
        { appliedCount: applied.length, applied },
        applied.length === 0
          ? 'PostgreSQL schema up to date'
          : 'Applied pending PostgreSQL SQL migrations on startup',
      );
    }
  } catch (error) {
    logger.warn(
      { err: error },
      'PostgreSQL unreachable at startup; /health/ready will report down until database recovers',
    );
  }

  startPoolMonitor();

  const server: Server = app.listen(env.API_PORT, env.API_HOST, () => {
    logger.info(
      { port: env.API_PORT, host: env.API_HOST, deployColor: env.DEPLOY_COLOR },
      'DemandFlow API server listening',
    );
  });

  let shuttingDown = false;

  const shutdown = (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;

    logger.info({ signal }, 'Received shutdown signal, draining HTTP server');

    const forceTimer = setTimeout(() => {
      logger.error('Graceful shutdown timed out; forcing exit');
      process.exit(1);
    }, 10_000);
    forceTimer.unref();

    server.close(async (closeErr) => {
      if (closeErr) {
        logger.error({ err: closeErr }, 'Error closing HTTP server');
      }
      await closePool();
      clearTimeout(forceTimer);
      process.exit(closeErr ? 1 : 0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((error) => {
  logger.fatal({ err: error }, 'Fatal startup failure');
  process.exit(1);
});
