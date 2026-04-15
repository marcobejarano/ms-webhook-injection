import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ObservabilityModule } from './infra/observability/observability.module';
import { envSchema } from './infra/config/env.schema';
import configs from './infra/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validate: (config) => envSchema.parse(config), // Zod validation
      load: configs, // Load domain-specific configs
    }),
    ObservabilityModule,
  ],
})
export class AppModule {}
