import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { SpanFactory } from './span.factory';
import { FastifyRequest } from 'fastify';

@Injectable()
export class TracingInterceptor implements NestInterceptor {
  constructor(private readonly spanFactory: SpanFactory) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest<FastifyRequest>();

    const method = req.method;
    const url = req.url;

    const span = this.spanFactory.createSpan(`${method} ${url}`);

    return next.handle().pipe(
      tap(() => {
        span.setAttribute('http.method', method);
        span.setAttribute('http.url', url);
        span.setAttribute('http.status_code', 200);
        span.end();
      }),
      catchError((err: unknown) => {
        const error = err as { statusCode?: number; message?: string };

        span.recordException(err as Error);
        span.setAttribute('http.status_code', error.statusCode ?? 500);
        span.end();

        throw err;
      }),
    );
  }
}
