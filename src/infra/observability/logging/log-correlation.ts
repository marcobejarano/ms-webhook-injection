import { context, trace } from '@opentelemetry/api';

export const getTraceContext = () => {
  const span = trace.getSpan(context.active());

  if (!span) return {};

  const spanContext = span.spanContext();

  return {
    traceId: spanContext.traceId,
    spanId: spanContext.spanId,
  };
};
