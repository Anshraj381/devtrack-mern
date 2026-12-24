
import assert from 'node:assert/strict';
import { test } from 'node:test';
import Issue from '../src/models/Issue.js';

const validIssue = {
  title: 'Fix login',
  description: 'The login form clears the email.',
};

async function assertValidationErrors(data, expectedKinds) {
  await assert.rejects(new Issue(data).validate(), (error) => {
    assert.equal(error.name, 'ValidationError');

    const actualKinds = Object.fromEntries(
      Object.entries(error.errors).map(
        ([field, detail]) => [field, detail.kind]
      )
    );

    assert.deepEqual(actualKinds, expectedKinds);
    return true;
  });
}

test('accepts valid data and trims text fields', async () => {
  const issue = new Issue({
    title: '  Fix login  ',
    description: `  ${validIssue.description}  `,
    status: 'resolved',
    priority: 'high',
    resolutionNotes: '  Fixed the issue.  ',
  });

  await issue.validate();

  assert.equal(issue.title, validIssue.title);
  assert.equal(issue.description, validIssue.description);
  assert.equal(issue.status, 'resolved');
  assert.equal(issue.priority, 'high');
  assert.equal(issue.resolutionNotes, 'Fixed the issue.');
});

test('sets default values', async () => {
  const issue = new Issue(validIssue);

  await issue.validate();

  assert.equal(issue.status, 'open');
  assert.equal(issue.priority, 'medium');
  assert.equal(issue.resolutionNotes, '');
});

test('rejects missing title and description', async () => {
  await assertValidationErrors({}, {
    title: 'required',
    description: 'required',
  });
});

test('rejects invalid status and priority', async () => {
  await assertValidationErrors(
    { ...validIssue, status: 'closed', priority: 'urgent' },
    { status: 'enum', priority: 'enum' }
  );
});

test('rejects invalid string lengths', async () => {
  await assertValidationErrors(
    {
      title: '  ab  ',
      description: 'a'.repeat(5001),
      resolutionNotes: 'a'.repeat(2001),
    },
    {
      title: 'minlength',
      description: 'maxlength',
      resolutionNotes: 'maxlength',
    }
  );

  await assertValidationErrors(
    { title: 'a'.repeat(121), description: '   ' },
    { title: 'maxlength', description: 'required' }
  );
});
