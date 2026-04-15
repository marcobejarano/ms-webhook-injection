import { Global, Module } from '@nestjs/common';
import { tracerProvider } from './providers/tracer.provider';
import { SpanFactory } from './span.factory';
import { TracingInterceptor } from './tracing.interceptor';

@Global()
@Module({
  providers: [tracerProvider, SpanFactory, TracingInterceptor],
  exports: [SpanFactory],
})
export class TracingModule {}
