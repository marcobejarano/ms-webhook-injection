import { Global, Module } from '@nestjs/common';
import { LoggingModule } from './logging/logging.module';
import { TracingModule } from './tracing/tracing.module';
import { MetricsModule } from './metrics/metrics.module';

Global();
@Module({
  imports: [LoggingModule, TracingModule, MetricsModule],
  exports: [LoggingModule, TracingModule, MetricsModule],
})
export class ObservabilityModule {}
