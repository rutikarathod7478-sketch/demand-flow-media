import pino from 'pino';
import { getEnv } from './env.js';

export function createLogger() {
  const env = getEnv();

  return pino({
    level: env.NODE_ENV === 'test' ? 'silent' : env.LOG_LEVEL,
    base: {
      service: 'demandflow-api',
      environment: env.NODE_ENV,
      deployColor: env.DEPLOY_COLOR,
    },
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'res.headers["set-cookie"]',
        '*.password',
        '*.token',
        '*.secret',
      ],
      censor: '[REDACTED]',
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  });
}

export const logger = createLogger();
