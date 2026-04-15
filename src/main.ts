import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ConfigService } from '@nestjs/config';
import { AppLoggerService } from './infra/observability/logging';
import { VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { initTracing } from './infra/observability/bootstrap/otel.bootstrap';

initTracing();

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { bufferLogs: true }, // Buffer logs so logger catches bootstrap logs
  );

  const configService = app.get(ConfigService); // Get ConfigService
  const logger = app.get(AppLoggerService);

  // Enable CORS
  app.enableCors({
    origin: configService.get<string>('cors.origin') || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'X-Requested-With'],
    credentials: true,
    maxAge: 3600,
  });

  // Global prefix + versioning
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const defaultVersion =
    configService.get<string>('app.defaultVersion') ?? undefined;
  app.enableVersioning({ type: VersioningType.URI, defaultVersion }); // Controllers define version: @Controller({ version: '1' })

  // Swagger config
  const swaggerConfig = new DocumentBuilder()
    .setTitle('MS-AUTH')
    .setDescription('Authentication & Authorization microservice')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('docs', app, document, {
    useGlobalPrefix: false,
  });
  // http://localhost:8081/docs

  // Start server on port from env or default 8081
  const port = configService.get<number>('app.port') || 8081;
  await app.listen(port);

  // Use Logger (which has log method) or PinoLogger (which has info method)
  // Logger from nestjs-pino uses .log(), .error(), etc. (NestJS compatible)
  logger.info(
    `Auth microservice is running on: http://localhost:${port}/${globalPrefix}${
      defaultVersion ? `/v${defaultVersion}` : ''
    }`,
  );
}
void bootstrap();
