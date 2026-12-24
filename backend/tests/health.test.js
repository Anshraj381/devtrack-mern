import { test } from 'node:test';
import request from 'supertest';
import app from '../src/app.js';

test('GET /api/health returns a JSON health response', async () => {
  await request(app)
    .get('/api/health')
    .expect(200)
    .expect('Content-Type', /application\/json/)
    .expect({ status: 'ok' });
});

test('GET /api/unknown returns a JSON 404 response', async () => {
  await request(app)
    .get('/api/unknown')
    .expect(404)
    .expect('Content-Type', /application\/json/)
    .expect({ message: 'Route not found.' });
});