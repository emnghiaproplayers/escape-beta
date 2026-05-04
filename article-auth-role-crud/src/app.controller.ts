import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { metricsMap } from './common/interceptors/logging.interceptor';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('metrics')
  getMetrics() {
    const result: Record<string, any> = {};
    for (const [route, durations] of metricsMap.entries()) {
      if (durations.length === 0) continue;
      const sorted = [...durations].sort((a, b) => a - b);
      const p50 = sorted[Math.floor(sorted.length * 0.5)];
      const p95 = sorted[Math.floor(sorted.length * 0.95)];
      result[route] = { p50, p95, count: sorted.length };
    }
    return result;
  }
}
