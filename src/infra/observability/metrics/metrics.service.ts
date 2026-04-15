import { Inject, Injectable } from '@nestjs/common';
import type { Meter } from '@opentelemetry/api';
import { OBSERVABILITY_TOKENS } from '../di-tokens/observability.tokens';

@Injectable()
export class MetricsService {
  constructor(
    @Inject(OBSERVABILITY_TOKENS.METER)
    private readonly meter: Meter,
  ) {}

  // ---- Counter ----
  createCounter(name: string, description?: string) {
    return this.meter.createCounter(name, {
      description,
    });
  }

  // ---- Histogram ----
  createHistogram(name: string, description?: string) {
    return this.meter.createHistogram(name, {
      description,
    });
  }

  // ---- Gauge (observable) ----
  createGauge(name: string, callback: () => number, description?: string) {
    const gauge = this.meter.createObservableGauge(name, {
      description,
    });

    gauge.addCallback((observableResult) => {
      observableResult.observe(callback());
    });

    return gauge;
  }
}
