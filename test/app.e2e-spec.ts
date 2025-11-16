import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';

describe('Snacks API (e2e)', () => {
  let app: INestApplication;
  let mongoServer: MongoMemoryServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [MongooseModule.forRoot(mongoUri), AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  let snackId: string;

  it('/snacks (POST)', async () => {
    const snack = {
      name: 'Sweet Potato Chips',
      calories: 150,
      flavor: 'Savory',
      isVegan: true,
    };

    const res = await request(app.getHttpServer())
      .post('/snacks')
      .send(snack)
      .expect(201);

    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe(snack.name);

    snackId = res.body._id;
  });

  it('/snacks (GET)', async () => {
    const res = await request(app.getHttpServer()).get('/snacks').expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('/snacks/:id (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get(`/snacks/${snackId}`)
      .expect(200);

    expect(res.body).toHaveProperty('_id');
    expect(res.body._id).toBe(snackId);
    expect(res.body.name).toBe('Sweet Potato Chips');
  });

  it('/snacks/:id (PATCH)', async () => {
    const update = { calories: 120 };

    const res = await request(app.getHttpServer())
      .patch(`/snacks/${snackId}`)
      .send(update)
      .expect(200);

    expect(res.body.calories).toBe(120);
  });

  it('/snacks/:id (DELETE)', async () => {
    await request(app.getHttpServer()).delete(`/snacks/${snackId}`).expect(200);

    // Confirma que não existe mais
    await request(app.getHttpServer()).get(`/snacks/${snackId}`).expect(404);
  });
});
