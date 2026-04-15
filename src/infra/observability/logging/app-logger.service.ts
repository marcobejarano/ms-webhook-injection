import { Inject, Injectable } from '@nestjs/common';
import type { Logger } from 'pino';
import { getTraceContext } from './log-correlation';
import { OBSERVABILITY_TOKENS } from '../di-tokens/observability.tokens';
import { normalizeError } from './utils/normalize-error';

@Injectable()
export class AppLoggerService {
  constructor(
    @Inject(OBSERVABILITY_TOKENS.LOGGER)
    private readonly logger: Logger,
  ) {}

  info(event: string, meta?: Record<string, unknown>) {
    this.logger.info(
      {
        ...getTraceContext(),
        ...meta,
      },
      event,
    );
  }

  warn(event: string, meta?: Record<string, unknown>) {
    this.logger.warn(
      {
        ...getTraceContext(),
        ...meta,
      },
      event,
    );
  }

  debug(event: string, meta?: Record<string, unknown>) {
    this.logger.debug(
      {
        ...getTraceContext(),
        ...meta,
      },
      event,
    );
  }

  error(event: string, error?: unknown, meta?: Record<string, unknown>) {
    this.logger.error(
      {
        ...getTraceContext(),
        ...meta,
        error: error ? normalizeError(error) : undefined,
      },
      event,
    );
  }
}
