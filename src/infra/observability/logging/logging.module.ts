import { Global, Module } from '@nestjs/common';
import { loggerProvider } from './providers/logger.provider';
import { AppLoggerService } from './app-logger.service';

@Global()
@Module({
  providers: [loggerProvider, AppLoggerService],
  exports: [AppLoggerService],
})
export class LoggingModule {}
