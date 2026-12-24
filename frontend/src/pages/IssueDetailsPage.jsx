
import { useEffect, useState } from 'react';

import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import {
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
  Clock,
} from 'lucide-react';

import { api } from '../services/api.js';
import IssueBadge from '../components/IssueBadge.jsx';
import IssueForm from '../components/IssueForm.jsx';
import { formatDate } from '../utils/formatDate.js';

function IssueDetails({ id }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const [message, setMessage] = useState(
    location.state?.message ?? ''
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadIssue() {
      try {
        const data = await api.getIssue(
          id,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setIssue(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadIssue();

    return () => controller.abort();
  }, [id]);

  
async function updateIssue(values) {
  const changes = Object.fromEntries(
    Object.entries(values).filter(
      ([key, value]) => value !== issue[key]
    )
  );

  if (Object.keys(changes).length === 0) {
    setEditing(false);
    setMessage('No changes were made.');
    return;
  }

  const updated = await api.updateIssue(
    id,
    changes
  );

  setIssue(updated);
  setEditing(false);
  setMessage('Issue updated successfully.');
  }

  async function deleteIssue() {
    const confirmed = window.confirm(
      `Delete "${issue.title}"? This cannot be undone.`
    );

    if (!confirmed || deleting) return;

    setDeleting(true);
    setDeleteError('');

    try {
      await api.deleteIssue(id);

      navigate('/issues', {
        replace: true,
        state: {
          message: 'Issue deleted successfully.',
        },
      });
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="content-panel" role="status">
        Loading issue...
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="error-panel" role="alert">
        <h2>Unable to load issue</h2>

        <p>{error || 'Issue not found.'}</p>

        <Link className="button-link" to="/issues">
          Back to issues
        </Link>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link className="text-link" to="/issues">
        <ArrowLeft size={17} />
        Back to issues
      </Link>

      {message && (
        <div className="success-panel" role="status">
          {message}
        </div>
      )}

      {deleteError && (
        <div className="error-panel" role="alert">
          {deleteError}
        </div>
      )}

      <header className="page-header">
        <div className="details-heading">
          <h1>{issue.title}</h1>

          <div className="issue-badges">
            <IssueBadge
              type="status"
              value={issue.status}
            />

            <IssueBadge
              type="priority"
              value={issue.priority}
            />
          </div>
        </div>

        {!editing && (
          <div className="header-actions">
            <button
              className="secondary-button"
              onClick={() => {
                setEditing(true);
                setMessage('');
              }}
              disabled={deleting}
            >
              <Pencil size={17} />
              Edit issue
            </button>

            <button
              className="danger-button"
              onClick={deleteIssue}
              disabled={deleting}
            >
              <Trash2 size={17} />

              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        )}
      </header>

      {editing ? (
        <IssueForm
        mode="edit"
        initialValues={issue}
        onSubmit={updateIssue}
        onCancel={() => setEditing(false)}
  />
) : (
        <>
          <article className="content-panel">
            <h2>Description</h2>

            <p className="issue-long-text">
              {issue.description}
            </p>
          </article>

          <article className="content-panel">
            <h2>Resolution notes</h2>

            <p className="issue-long-text">
              {issue.resolutionNotes ||
                'No resolution notes added yet.'}
            </p>
          </article>

          <article className="content-panel">
            <h2>Issue information</h2>

            <div className="metadata-grid">
              <div className="metadata-item">
                <Calendar size={20} />

                <div>
                  <span>Created</span>
                  <strong>
                    {formatDate(issue.createdAt)}
                  </strong>
                </div>
              </div>

              <div className="metadata-item">
                <Clock size={20} />

                <div>
                  <span>Last updated</span>
                  <strong>
                    {formatDate(issue.updatedAt)}
                  </strong>
                </div>
              </div>
            </div>

            <p className="muted-text issue-id">
              Issue ID: {issue._id}
            </p>
          </article>
        </>
      )}
    </section>
  );
}

export default function IssueDetailsPage() {
  const { id } = useParams();

  return <IssueDetails key={id} id={id} />;
}
