import { Provider } from '@nestjs/common';
import { metrics } from '@opentelemetry/api';
import { ConfigService } from '@nestjs/config';
import { OBSERVABILITY_TOKENS } from '../../di-tokens/observability.tokens';

export const meterProvider: Provider = {
  provide: OBSERVABILITY_TOKENS.METER,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    return metrics.getMeter(
      configService.get<string>('app.name') ?? 'ms-unknown',
    );
  },
};
