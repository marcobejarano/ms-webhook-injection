import { Provider } from '@nestjs/common';
import { trace, Tracer } from '@opentelemetry/api';
import { OBSERVABILITY_TOKENS } from '../../di-tokens/observability.tokens';
import { ConfigService } from '@nestjs/config';

export const tracerProvider: Provider = {
  provide: OBSERVABILITY_TOKENS.TRACER,
  inject: [ConfigService],
  useFactory: (configService: ConfigService): Tracer => {
    return trace.getTracer(
      configService.get<string>('app.name') ?? 'ms-unknown',
    );
  },
};
