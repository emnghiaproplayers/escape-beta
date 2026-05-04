import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export const metricsMap = new Map<string, number[]>();

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();
    const req = ctx.switchToHttp().getRequest();
    return next.handle().pipe(
      tap(() => {
        const res = ctx.switchToHttp().getResponse();
        const duration = Date.now() - start;
        console.log(`[LOG] ${req.method} ${req.url} ${res.statusCode} ${duration}ms`);

        const route = `${req.method} ${req.route?.path || req.url}`;
        if (!metricsMap.has(route)) {
          metricsMap.set(route, []);
        }
        metricsMap.get(route)!.push(duration);
      }),
    );
  }
}
