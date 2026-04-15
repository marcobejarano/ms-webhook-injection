import { Global, Module } from '@nestjs/common';
import { meterProvider } from './providers/meter.provider';
import { MetricsService } from './metrics.service';

@Global()
@Module({
  providers: [meterProvider, MetricsService],
  exports: [MetricsService],
})
export class MetricsModule {}
