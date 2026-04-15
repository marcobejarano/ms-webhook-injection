import { z } from 'zod';

export const envSchema = z.object({
  // ===============================
  // Node & Environment
  // ===============================
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'), // Environment mode, affects logging, debugging, and optimizations

  // ===============================
  // Server
  // ===============================
  PORT: z.coerce.number().default(8081), // Port the server listens on

  // ===============================
  // App
  // ===============================
  APP_NAME: z.string(),
  DEFAULT_VERSION: z.string().optional(),

  // ===============================
  // OTel
  // ===============================
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string(),

  // ===============================
  // Database
  // ===============================
  MS_AUTH_DATABASE_URL: z.url(), // Must be a valid URL string
  DB_POOL_MAX: z.coerce.number(), // will convert "10" -> 10

  // ===============================
  // Supabase
  // ===============================
  SUPABASE_URL: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string(),
  SUPABASE_SECRET_KEY: z.string(),
  SUPABASE_JWT_SIGNING_KEY_DISCOVERY_URL: z.url(),

  // ===============================
  // Apache Kafka
  // ===============================
  KAFKA_BOOTSTRAP_SERVERS: z.string(),
  KAFKA_CONSUMER_GROUP: z.string(),

  // ===============================
  // Frontend / CORS
  // ===============================
  FRONTEND_URL: z.url(), // URL of the frontend app allowed for CORS requests
  FRONTEND_RESET_PASSWORD_URL: z.url(), // URL of the frotend for password reset

  // ===============================
  // Logging
  // ===============================
  LOG_LEVEL: z.string().default('info'), // Logging verbosity (info, debug, warn, error)

  // ===============================
  // HTTP Client / Microservice Communication
  // ===============================
  HTTP_TIMEOUT: z.coerce.number().default(10000), // Timeout for HTTP requests in milliseconds
  HTTP_CONNECT_TIMEOUT: z.coerce.number().default(5000), // Connection timeout for HTTP requests in milliseconds

  // ===============================
  // Cookies
  // ===============================
  AUTH_COOKIE_SECRET: z.string(),
});
