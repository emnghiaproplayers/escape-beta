import { Injectable } from '@nestjs/common';
import { Article } from './article.type';

@Injectable()
export class ArticleService {
    private readonly articles: Article[] = [
        {
            id: 1,
            title: 'Article 1',
            content: 'Content 1',
            tag: ['Angular'],
        },
        {
            id: 2,
            title: 'Article 2',
            content: 'Content 2',
            tag: ['Angular', 'NestJS'],
        },
        {
            id: 3,
            title: 'Article 3',
            content: 'Content 3',
            tag: ['NodeJS'],
        },
    ];

    list(tag?: string) {
        if (tag) {
            return this.articles.filter((article) => article.tag.includes(tag));
        }
        return this.articles;
    }

    create(dto: { title: string; content: string; tag: string[] }) {
        const ids = this.articles.map((article) => article.id);
        const maxId = Math.max(...ids);
        const newArticle: Article = {
            id: maxId + 1,
            ...dto,
        };
        this.articles.push(newArticle);
        return this.articles;
    }

    update(id: number, dto: { title: string; content: string; tag: string[] }) {
        const index = this.articles.findIndex((article) => Number(article.id) === Number(id));
        if (index === -1) {
            throw new Error('Article not found');
        }
        this.articles[index] = { ...this.articles[index], ...dto };
        return this.articles;
    }

    remove(id: number) {
        const index = this.articles.findIndex((article) => Number(article.id) === Number(id));
        if (index === -1) {
            throw new Error('Article not found');
        }
        this.articles.splice(index, 1);
        return this.articles;
    }
}
