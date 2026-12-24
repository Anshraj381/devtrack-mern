
import {
  ISSUE_LIMITS,
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
} from './issueConstants.js';

export function validateIssue(values) {
  const errors = {};

  const title = values.title.trim();
  const description = values.description.trim();
  const notes = values.resolutionNotes.trim();

  if (title.length < ISSUE_LIMITS.titleMin) {
    errors.title = 'Title must contain at least 3 characters.';
  } else if (title.length > ISSUE_LIMITS.titleMax) {
    errors.title = 'Title cannot exceed 120 characters.';
  }

  if (!description) {
    errors.description = 'Description is required.';
  } else if (
    description.length > ISSUE_LIMITS.descriptionMax
  ) {
    errors.description =
      'Description cannot exceed 5000 characters.';
  }

  if (
    !ISSUE_STATUSES.some(
      option => option.value === values.status
    )
  ) {
    errors.status = 'Select a valid status.';
  }

  if (
    !ISSUE_PRIORITIES.some(
      option => option.value === values.priority
    )
  ) {
    errors.priority = 'Select a valid priority.';
  }

  if (notes.length > ISSUE_LIMITS.resolutionNotesMax) {
    errors.resolutionNotes =
      'Resolution notes cannot exceed 2000 characters.';
  }

  return errors;
}

export function normalizeIssue(values) {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    status: values.status,
    priority: values.priority,
    resolutionNotes: values.resolutionNotes.trim(),
  };
}
