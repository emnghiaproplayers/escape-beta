import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArticleModule } from './article/article.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [ArticleModule, CommonModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
