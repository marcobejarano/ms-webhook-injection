import { Inject, Injectable } from '@nestjs/common';
import {
  context,
  trace,
  Span,
  SpanOptions,
  type Tracer,
} from '@opentelemetry/api';
import { OBSERVABILITY_TOKENS } from '../di-tokens/observability.tokens';

@Injectable()
export class SpanFactory {
  constructor(
    @Inject(OBSERVABILITY_TOKENS.TRACER)
    private readonly tracer: Tracer,
  ) {}

  createSpan(name: string, options?: SpanOptions): Span {
    return this.tracer.startSpan(name, options);
  }

  async withSpan<T>(
    name: string,
    fn: (span: Span) => Promise<T>,
    options?: SpanOptions,
  ): Promise<T> {
    const span = this.tracer.startSpan(name, options);

    return context.with(trace.setSpan(context.active(), span), async () => {
      try {
        const result = await fn(span);

        span.setStatus({ code: 1 }); // OK
        return result;
      } catch (err) {
        span.recordException(err as Error);
        span.setStatus({ code: 2 }); // ERROR
        throw err;
      } finally {
        span.end();
      }
    });
  }
}
