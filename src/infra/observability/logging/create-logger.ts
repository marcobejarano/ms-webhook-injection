import pino, { Logger } from 'pino';
import { LoggerConfig } from './logger.config';

export const createLogger = (config: LoggerConfig): Logger => {
  return pino({
    level: config.level,
    base: {
      service: config.serviceName ?? 'ms-unknown',
    },
    transport: config.pretty
      ? {
          target: 'pino-pretty',
        }
      : undefined,
  });
};
