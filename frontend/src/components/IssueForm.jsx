
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Save, Plus } from 'lucide-react';

import {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
  ISSUE_LIMITS,
} from '../utils/issueConstants.js';

import {
  validateIssue,
  normalizeIssue,
} from '../utils/validateIssue.js';

export default function IssueForm({
  initialValues = {},
  onSubmit,
  mode = 'create',
  cancelTo = '/issues',
  onCancel,
}) {
  const [values, setValues] = useState({
    title: initialValues.title ?? '',
    description: initialValues.description ?? '',
    status: initialValues.status ?? 'open',
    priority: initialValues.priority ?? 'medium',
    resolutionNotes:
      initialValues.resolutionNotes ?? '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isEditing = mode === 'edit';

  function handleChange(event) {
    const { name, value } = event.target;

    setValues(previous => ({
      ...previous,
      [name]: value,
    }));

    setErrors(previous => ({
      ...previous,
      [name]: undefined,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setSubmitError('');

    const validationErrors = validateIssue(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit(normalizeIssue(values));
    } catch (error) {
      const fieldErrors = {};

      for (const item of error.errors ?? []) {
        fieldErrors[item.field] = item.message;
      }

      setErrors(fieldErrors);

      setSubmitError(
        error.message || 'Unable to save issue.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function fieldError(name) {
    return errors[name] ? (
      <span
        className="field-error"
        id={`${name}-error`}
      >
        {errors[name]}
      </span>
    ) : null;
  }

  return (
    <form
      className="content-panel issue-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-heading">
        <h2>Issue information</h2>
        <p className="muted-text">
          Fields marked with * are required.
        </p>
      </div>

      {submitError && (
        <div className="error-panel" role="alert">
          {submitError}
        </div>
      )}

      <fieldset
        className="form-fields"
        disabled={submitting}
      >
        <div className="form-field">
          <label htmlFor="title">
            Issue title *
          </label>

          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="e.g. Login page not working"
            maxLength={ISSUE_LIMITS.titleMax}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title ? 'title-error' : undefined
            }
            required
          />

          {fieldError('title')}

          <span className="character-count">
            {values.title.length}/120
          </span>
        </div>

        <div className="form-field">
          <label htmlFor="description">
            Description *
          </label>

          <textarea
            id="description"
            name="description"
            rows={6}
            value={values.description}
            onChange={handleChange}
            placeholder="Describe the issue and steps to reproduce..."
            maxLength={ISSUE_LIMITS.descriptionMax}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? 'description-error'
                : undefined
            }
            required
          />

          {fieldError('description')}

          <span className="character-count">
            {values.description.length}/5000
          </span>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="status">Status</label>

            <select
              id="status"
              name="status"
              value={values.status}
              onChange={handleChange}
              aria-invalid={Boolean(errors.status)}
              aria-describedby={
                errors.status
                  ? 'status-error'
                  : undefined
              }
            >
              {ISSUE_STATUSES.map(option => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>

            {fieldError('status')}
          </div>

          <div className="form-field">
            <label htmlFor="priority">
              Priority
            </label>

            <select
              id="priority"
              name="priority"
              value={values.priority}
              onChange={handleChange}
              aria-invalid={Boolean(errors.priority)}
              aria-describedby={
                errors.priority
                  ? 'priority-error'
                  : undefined
              }
            >
              {ISSUE_PRIORITIES.map(option => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>

            {fieldError('priority')}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="resolutionNotes">
            Resolution notes (optional)
          </label>

          <textarea
            id="resolutionNotes"
            name="resolutionNotes"
            rows={4}
            value={values.resolutionNotes}
            onChange={handleChange}
            maxLength={ISSUE_LIMITS.resolutionNotesMax}
            placeholder="Add investigation or resolution details..."
            aria-invalid={Boolean(errors.resolutionNotes)}
            aria-describedby={
              errors.resolutionNotes
                ? 'resolutionNotes-error'
                : undefined
            }
          />

          {fieldError('resolutionNotes')}

          <span className="character-count">
            {values.resolutionNotes.length}/2000
          </span>
        </div>
      </fieldset>

      <div className="form-actions">
        {!submitting && (
  onCancel ? (
    <button
      type="button"
      className="secondary-button"
      onClick={onCancel}
    >
      Cancel
    </button>
  ) : (
    <Link
      className="secondary-button"
      to={cancelTo}
    >
      Cancel
    </Link>
  )
)}

        <button
          className="primary-button"
          type="submit"
          disabled={submitting}
        >
          {isEditing
            ? <Save size={17} />
            : <Plus size={17} />}

          {submitting
            ? 'Saving...'
            : isEditing
              ? 'Save changes'
              : 'Create issue'}
        </button>
      </div>
    </form>
  );
}
