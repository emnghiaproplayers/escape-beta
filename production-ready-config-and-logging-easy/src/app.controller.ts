import { Controller, Get, Inject } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import appConfig from './config/app.config';

@Controller()
export class AppController {
  constructor(
    @Inject(appConfig.KEY)
    private readonly config: ConfigType<typeof appConfig>,
  ) { }

  @Get('config')
  getConfig() {
    return {
      port: this.config.port,
      environment: this.config.environment,
    };
  }
}
