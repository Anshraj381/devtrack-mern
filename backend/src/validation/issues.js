
import { issueFields } from '../models/Issue.js';

function isRequestObject(value) {
  if (value === null || typeof value !== 'object') {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype ||
         prototype === null;
}

function getStringError(value, rules) {
  if (rules.required && value.length === 0) {
    return 'This field is required.';
  }

  if (rules.enum && !rules.enum.includes(value)) {
    return `Must be one of: ${rules.enum.join(', ')}.`;
  }

  if (
    rules.minlength !== undefined &&
    value.length < rules.minlength
  ) {
    return `Must be at least ${rules.minlength} characters.`;
  }

  if (
    rules.maxlength !== undefined &&
    value.length > rules.maxlength
  ) {
    return `Must be at most ${rules.maxlength} characters.`;
  }
}

function validateIssue(body, { partial }) {
  if (!isRequestObject(body)) {
    return {
      ok: false,
      errors: [
        { field: '$body', message: 'Expected a JSON object.' }
      ],
    };
  }

  const entries = Object.entries(body);

  if (partial && entries.length === 0) {
    return {
      ok: false,
      errors: [
        {
          field: '$body',
          message: 'Provide at least one field to update.'
        }
      ],
    };
  }

  const data = {};
  const errors = [];

  if (!partial) {
    for (const [field, rules] of Object.entries(issueFields)) {
      if (
        rules.required &&
        rules.default === undefined &&
        !Object.hasOwn(body, field)
      ) {
        errors.push({
          field,
          message: 'This field is required.'
        });
      }
    }
  }

  for (const [field, rawValue] of entries) {
    if (!Object.hasOwn(issueFields, field)) {
      errors.push({ field, message: 'Unknown field.' });
      continue;
    }

    if (typeof rawValue !== 'string') {
      errors.push({ field, message: 'Must be a string.' });
      continue;
    }

    const rules = issueFields[field];
    const value = rules.trim ? rawValue.trim() : rawValue;
    const message = getStringError(value, rules);

    if (message) {
      errors.push({ field, message });
      continue;
    }

    data[field] = value;
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data };
}

export function validateIssueCreate(body) {
  return validateIssue(body, { partial: false });
}

export function validateIssuePatch(body) {
  return validateIssue(body, { partial: true });
}
