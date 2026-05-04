import { Controller, Body, Get, Post, Patch, Delete, Param, Query, UseGuards } from '@nestjs/common';
import { ArticleService } from './article.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { SkipAuth } from '../common/decorators/skip-auth.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { TrimAndLowercasePipe } from '../common/pipes/trim-lowercase.pipe';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('articles')
export class ArticleController {
    constructor(private readonly articleService: ArticleService) { }

    @SkipAuth()
    @Get()
    list(@Query('tag', TrimAndLowercasePipe) tag?: string) {
        return this.articleService.list(tag);
    }

    @Post()
    create(@Body() dto: CreateArticleDto) {
        return this.articleService.create(dto as any);
    }

    @Patch(':id')
    update(@Param('id') id: number, @Body() dto: UpdateArticleDto) {
        return this.articleService.update(id, dto as any);
    }

    @Roles(UserRole.ADMIN)
    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.articleService.remove(id);
    }
}
