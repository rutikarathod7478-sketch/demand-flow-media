import express, { type Express } from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { requestIdMiddleware } from './middleware/requestId.js';
import { applySecurityMiddleware } from './middleware/security.js';
import { healthRouter } from './modules/health/health.routes.js';
import { v1Router } from './routes/v1.js';

export function createApp(): Express {
  const app = express();

  app.use(requestIdMiddleware);
  app.use(
    pinoHttp({
      logger,
      customProps: (_req, res) => ({
        requestId: res.locals.requestId,
      }),
      autoLogging: {
        ignore: (req) => req.url === '/health/live' || req.url === '/api/v1/health/live',
      },
    }),
  );

  applySecurityMiddleware(app);
  app.use('/api/v1/careers', express.json({ limit: '4mb' }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Lightweight root health endpoints for container probes
  app.use('/health', healthRouter);

  // Versioned API surface
  app.use('/api/v1', v1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
