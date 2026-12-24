
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  validateIssueCreate,
  validateIssuePatch,
} from '../src/validation/issues.js';

const validIssue = {
  title: 'Fix login',
  description: 'The login form clears the email.',
};

test('creation accepts valid input and trims text', () => {
  assert.deepEqual(
    validateIssueCreate({
      ...validIssue,
      title: '  Fix login  ',
      status: 'in_progress',
      priority: 'high',
      resolutionNotes: '  Investigating  ',
    }),
    {
      ok: true,
      data: {
        ...validIssue,
        status: 'in_progress',
        priority: 'high',
        resolutionNotes: 'Investigating',
      },
    }
  );

  assert.deepEqual(validateIssueCreate(validIssue), {
    ok: true,
    data: validIssue,
  });
});

test('creation rejects missing required fields', () => {
  assert.deepEqual(
    validateIssueCreate({ description: '   ' }),
    {
      ok: false,
      errors: [
        { field: 'title', message: 'This field is required.' },
        { field: 'description', message: 'This field is required.' },
      ],
    }
  );
});

test('creation rejects incorrect data types', () => {
  assert.deepEqual(
    validateIssueCreate({
      title: 123,
      description: null,
      priority: ['high'],
      resolutionNotes: {},
    }),
    {
      ok: false,
      errors: [
        { field: 'title', message: 'Must be a string.' },
        { field: 'description', message: 'Must be a string.' },
        { field: 'priority', message: 'Must be a string.' },
        { field: 'resolutionNotes', message: 'Must be a string.' },
      ],
    }
  );
});

test('creation rejects unknown and invalid fields', () => {
  assert.deepEqual(
    validateIssueCreate({
      ...validIssue,
      title: ' ab ',
      description: 'a'.repeat(5001),
      status: 'closed',
      priority: 'urgent',
      resolutionNotes: 'a'.repeat(2001),
      createdAt: '2026-12-24',
    }),
    {
      ok: false,
      errors: [
        {
          field: 'title',
          message: 'Must be at least 3 characters.'
        },
        {
          field: 'description',
          message: 'Must be at most 5000 characters.'
        },
        {
          field: 'status',
          message: 'Must be one of: open, in_progress, resolved.'
        },
        {
          field: 'priority',
          message: 'Must be one of: low, medium, high.'
        },
        {
          field: 'resolutionNotes',
          message: 'Must be at most 2000 characters.'
        },
        {
          field: 'createdAt',
          message: 'Unknown field.'
        },
      ],
    }
  );
});

test('both validators reject invalid body shapes', () => {
  for (const validate of [
    validateIssueCreate,
    validateIssuePatch
  ]) {
    for (const body of [null, undefined, [], 'issue', 123]) {
      assert.deepEqual(validate(body), {
        ok: false,
        errors: [
          { field: '$body', message: 'Expected a JSON object.' }
        ],
      });
    }
  }
});

test('patch preserves omitted fields and allows clearing notes', () => {
  assert.deepEqual(
    validateIssuePatch({ status: 'resolved' }),
    {
      ok: true,
      data: { status: 'resolved' },
    }
  );

  assert.deepEqual(
    validateIssuePatch({ resolutionNotes: '   ' }),
    {
      ok: true,
      data: { resolutionNotes: '' },
    }
  );
});

test('patch rejects empty or invalid fields', () => {
  assert.deepEqual(validateIssuePatch({}), {
    ok: false,
    errors: [
      {
        field: '$body',
        message: 'Provide at least one field to update.'
      }
    ],
  });

  assert.deepEqual(
    validateIssuePatch({
      title: ' ',
      status: null,
      extra: 'x'
    }),
    {
      ok: false,
      errors: [
        { field: 'title', message: 'This field is required.' },
        { field: 'status', message: 'Must be a string.' },
        { field: 'extra', message: 'Unknown field.' },
      ],
    }
  );
});
