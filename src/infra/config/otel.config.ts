export default () => ({
  otel: {
    exporterOtlpEndpoint: process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  },
});
