
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Layers,
  CircleAlert,
  Clock,
  CheckCircle,
  Plus,
  Flag,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

import { api } from '../services/api.js';
import StatCard from '../components/StatCard.jsx';
import IssueBadge from '../components/IssueBadge.jsx';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [statsData, issueData] =
          await Promise.all([
            api.getIssueStats(controller.signal),
            api.listIssues(
              {
                limit: 5,
                sort: 'newest',
              },
              controller.signal,
            ),
          ]);

        if (!controller.signal.aborted) {
          setStats(statsData);
          setIssues(issueData.issues);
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

    loadDashboard();

    return () => controller.abort();
  }, [refreshKey]);

  function refreshDashboard() {
    setRefreshKey(previous => previous + 1);
  }

  const resolutionRate =
    stats?.total > 0
      ? Math.round(
          (stats.resolved / stats.total) * 100
        )
      : 0;

  return (
    <section className="dashboard-page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Monitor and manage your development issues.
          </p>
        </div>

        <div className="header-actions">
          <button
            className="secondary-button"
            onClick={refreshDashboard}
            disabled={loading}
            aria-label="Refresh dashboard"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <Link
            className="button-link"
            to="/issues/new"
          >
            <Plus size={18} />
            New issue
          </Link>
        </div>
      </header>

      {loading && (
        <div className="content-panel" role="status">
          Loading dashboard...
        </div>
      )}

      {!loading && error && (
        <div className="error-panel" role="alert">
          <p>{error}</p>

          <button
            className="secondary-button"
            onClick={refreshDashboard}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && stats && (
        <>
          <div className="stats-grid">
            <StatCard
              title="Total Issues"
              value={stats.total}
              icon={Layers}
              tone="indigo"
            />

            <StatCard
              title="Open Issues"
              value={stats.open}
              icon={CircleAlert}
              tone="red"
            />

            <StatCard
              title="In Progress"
              value={stats.inProgress}
              icon={Clock}
              tone="amber"
            />

            <StatCard
              title="Resolved"
              value={stats.resolved}
              icon={CheckCircle}
              tone="green"
            />
          </div>

          <div className="content-panel">
            <h2>Resolution progress</h2>

            <div className="progress-heading">
              <strong>{resolutionRate}%</strong>
              <span>Issues resolved</span>
            </div>

            <progress
              className="resolution-progress"
              value={resolutionRate}
              max={100}
              aria-label="Issue resolution progress"
            />

            <p className="muted-text">
              {stats.resolved} of {stats.total} issues
              resolved
            </p>
          </div>

          {stats.highPriority > 0 && (
            <div className="priority-alert">
              <Flag size={20} aria-hidden="true" />

              <span>
                {stats.highPriority} high-priority
                {' '}
                {stats.highPriority === 1
                  ? 'issue'
                  : 'issues'}
                {' '}in your workspace
              </span>
            </div>
          )}

          <div className="content-panel">
            <div className="panel-header">
              <h2>Recent issues</h2>

              <Link
                className="text-link"
                to="/issues"
              >
                View all
                <ArrowRight size={16} />
              </Link>
            </div>

            {issues.length === 0 ? (
              <div className="empty-state">
                <Layers size={36} />
                <h3>No issues yet</h3>
                <p>
                  Create your first issue to get started.
                </p>

                <Link
                  className="button-link"
                  to="/issues/new"
                >
                  Create issue
                </Link>
              </div>
            ) : (
              <div className="recent-issues">
                {issues.map(issue => (
                  <Link
                    key={issue._id}
                    className="recent-issue"
                    to={`/issues/${issue._id}`}
                  >
                    <div className="recent-issue-info">
                      <strong>{issue.title}</strong>

                      <p>{issue.description}</p>
                    </div>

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

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
