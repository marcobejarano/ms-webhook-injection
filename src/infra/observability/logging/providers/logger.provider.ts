import { ConfigService } from '@nestjs/config';
import { createLogger } from '../create-logger';
import { OBSERVABILITY_TOKENS } from '../../di-tokens/observability.tokens';

export const loggerProvider = {
  provide: OBSERVABILITY_TOKENS.LOGGER,
  useFactory: (configService: ConfigService) => {
    return createLogger({
      level: configService.get<string>('logger.level') ?? 'info',
      serviceName: configService.get<string>('app.name'),
      pretty: configService.get<string>('app.env') !== 'production',
    });
  },
  inject: [ConfigService],
};
