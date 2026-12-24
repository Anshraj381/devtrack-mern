
import assert from 'node:assert/strict';
import { test } from 'node:test';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import Issue from '../src/models/Issue.js';

const api = request(app);
const base = '/api/issues';

const validIssue = {
  title: 'Fix login',
  description: 'The login form clears the email.',
  priority: 'high',
};

// TEST 1: Invalid request validation
test('rejects invalid bodies, IDs, and list parameters', async () => {
  const invalidCreate = await api
    .post(base)
    .send({
      ...validIssue,
      title: 123,
      createdAt: '2026-01-01',
    })
    .expect(400);

  assert.deepEqual(invalidCreate.body.errors, [
    {
      field: 'title',
      message: 'Must be a string.',
    },
    {
      field: 'createdAt',
      message: 'Unknown field.',
    },
  ]);

  for (const method of ['get', 'patch', 'delete']) {
    const response = await api[method](
      `${base}/invalid-id`
    ).expect(400);

    assert.equal(response.body.errors[0].field, 'id');
  }

  const id = new mongoose.Types.ObjectId();

  await api
    .patch(`${base}/${id}`)
    .send({})
    .expect(400);

  await api
    .patch(`${base}/${id}`)
    .send({ updatedAt: '2026-01-01' })
    .expect(400);

  await api
    .post(base)
    .set('Content-Type', 'application/json')
    .send('{"title":')
    .expect(400, {
      message: 'Invalid request.',
    });

  const invalidQueries = [
    ['page=0', 'page'],
    ['limit=101', 'limit'],
    ['sort=title', 'sort'],
    ['status=closed', 'status'],
    ['priority=urgent', 'priority'],
    ['status=open&status=resolved', 'status'],
    ['extra=value', 'extra'],
    [`q=${'a'.repeat(121)}`, 'q'],
  ];

  for (const [query, field] of invalidQueries) {
    const response = await api
      .get(`${base}?${query}`)
      .expect(400);

    assert.equal(response.body.errors[0].field, field);
  }
});

// TEST 2: Unexpected database error handling
test('returns a generic 500 when a database operation rejects', async (t) => {
  t.mock.method(Issue, 'findById', async () => {
    throw new Error('Internal driver details');
  });

  const id = new mongoose.Types.ObjectId();

  await api
    .get(`${base}/${id}`)
    .expect(500, {
      message: 'Internal server error.',
    });
});

// TEST 3: Missing issue handling
test('returns 404 when an issue does not exist', async (t) => {
  t.mock.method(Issue, 'findById', async () => null);

  const id = new mongoose.Types.ObjectId();

  await api
    .get(`${base}/${id}`)
    .expect(404, {
      message: 'Issue not found.',
    });
});
