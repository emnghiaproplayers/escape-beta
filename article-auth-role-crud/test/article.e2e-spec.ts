import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('ArticleController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('Test 1 (happy): POST /articles với token admin + body hợp lệ', async () => {
    const response = await request(app.getHttpServer())
      .post('/articles')
      .set('Authorization', 'Bearer user-admin-1')
      .send({ title: 'Intro to NestJS pipeline', content: 'Request lifecycle', tag: 'nest' })
      .expect(201);

    expect(Array.isArray(response.body)).toBe(true);
    const newArticle = response.body[response.body.length - 1];
    expect(newArticle).toHaveProperty('id');
    expect(newArticle.title).toBe('Intro to NestJS pipeline');
    expect(newArticle.tag).toBe('nest');
  });

  it('Test 2 (auth fail): POST /articles không gửi Authorization', async () => {
    const response = await request(app.getHttpServer())
      .post('/articles')
      .send({ title: 'Should fail', content: 'no auth' })
      .expect(401);

    expect(response.body.code).toBe('UNAUTHENTICATED');
  });

  it('Test 3 (role fail): DELETE /articles/1 với token member', async () => {
    const response = await request(app.getHttpServer())
      .delete('/articles/1')
      .set('Authorization', 'Bearer user-member-42')
      .expect(403);

    expect(response.body.code).toBe('FORBIDDEN_ROLE');
  });

  it('Test 4 (validation fail): GET /articles?tag=%20', async () => {
    const response = await request(app.getHttpServer())
      .get('/articles?tag=%20')
      .expect(400);

    expect(response.body.code).toBe('EMPTY_TAG');
  });

  it('Test 5 (patch happy): PATCH /articles/1 với token member + body hợp lệ', async () => {
    const response = await request(app.getHttpServer())
      .patch('/articles/1')
      .set('Authorization', 'Bearer user-member-10')
      .send({ title: 'Updated Title' })
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    const updatedArticle = response.body.find(a => a.id === 1);
    expect(updatedArticle).toBeDefined();
    expect(updatedArticle.title).toBe('Updated Title');
  });
});
