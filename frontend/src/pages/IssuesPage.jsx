
import { useEffect, useState } from 'react';
import {
  Link,
  useSearchParams,
  useLocation,
} from 'react-router-dom';

import {
  Plus,
  Search,
  List,
  RefreshCw,
} from 'lucide-react';

import { api } from '../services/api.js';
import IssueTable from '../components/IssueTable.jsx';
import Pagination from '../components/Pagination.jsx';

import {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
  ISSUE_SORT_OPTIONS,
  ISSUE_LIMITS,
} from '../utils/issueConstants.js';

export default function IssuesPage() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const location = useLocation();

  const q = searchParams.get('q') || '';
  const status = searchParams.get('status') || '';
  const priority = searchParams.get('priority') || '';
  const sort = searchParams.get('sort') || 'newest';

  const requestedPage = Number(
    searchParams.get('page') || 1
  );

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? requestedPage
      : 1;

  const limit = ISSUE_LIMITS.pageSize;

  useEffect(() => {
    const controller = new AbortController();

    async function loadIssues() {
      setLoading(true);
      setError('');

      try {
        const data = await api.listIssues(
          {
            q,
            status,
            priority,
            sort,
            page,
            limit,
          },
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setResult(data);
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

    // Avoid sending a request for every keystroke.
    const timeout = setTimeout(loadIssues, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [
    q,
    status,
    priority,
    sort,
    page,
    limit,
    refreshKey,
  ]);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    next.delete('page');

    setSearchParams(next, {
      replace: key === 'q',
    });
  }

  function changePage(nextPage) {
    const next = new URLSearchParams(searchParams);

    next.set('page', String(nextPage));

    setSearchParams(next);
  }

  function clearFilters() {
    setSearchParams({});
  }

  function refreshIssues() {
    setRefreshKey(previous => previous + 1);
  }

  const issues = result?.issues ?? [];
  const pagination = result?.pagination;

  return (
    <section className="issues-page">
      <header className="page-header">
        <div>
          <h1>All Issues</h1>

          <p>
            Browse and manage your development issues.
          </p>
        </div>

        <div className="header-actions">
          <button
            className="secondary-button"
            onClick={refreshIssues}
            disabled={loading}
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

      {location.state?.message && (
        <div className="success-panel" role="status">
            {location.state.message}
        </div>
    )}

      <div className="content-panel filter-panel">
        <div className="search-field">
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            aria-label="Search issues"
            placeholder="Search by title or description..."
            value={q}
            maxLength={ISSUE_LIMITS.searchMax}
            onChange={event =>
              updateFilter('q', event.target.value)
            }
          />
        </div>

        <div className="filter-grid">
          <label className="filter-field">
            <span>Status</span>

            <select
              value={status}
              onChange={event =>
                updateFilter('status', event.target.value)
              }
            >
              <option value="">All statuses</option>

              {ISSUE_STATUSES.map(option => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Priority</span>

            <select
              value={priority}
              onChange={event =>
                updateFilter('priority', event.target.value)
              }
            >
              <option value="">All priorities</option>

              {ISSUE_PRIORITIES.map(option => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Sort by</span>

            <select
              value={sort}
              onChange={event =>
                updateFilter('sort', event.target.value)
              }
            >
              {ISSUE_SORT_OPTIONS.map(option => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="filter-footer">
          <span
            className="muted-text"
            aria-live="polite"
          >
            {loading
              ? 'Searching issues...'
              : error
                ? 'Unable to retrieve issues'
                : `Showing ${issues.length} of ${
                    pagination?.total ?? 0
                  } issues`}
          </span>

          <button
            className="text-button"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        </div>
      </div>

      {loading && (
        <div className="content-panel" role="status">
          Loading issues...
        </div>
      )}

      {!loading && error && (
        <div className="error-panel" role="alert">
          <p>{error}</p>

          <button
            className="secondary-button"
            onClick={refreshIssues}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && issues.length === 0 && (
        <div className="content-panel empty-state">
          <List size={38} aria-hidden="true" />

          <h3>No issues found</h3>

          <p>
            {pagination?.total > 0
              ? 'There are no issues on this page.'
              : 'Try changing your filters or create a new issue.'}
          </p>

          {page > 1 ? (
            <button
              className="secondary-button"
              onClick={() => changePage(1)}
            >
              Return to first page
            </button>
          ) : (
            <button
              className="secondary-button"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {!loading && !error && issues.length > 0 && (
        <div className="content-panel table-panel">
          <IssueTable issues={issues} />

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={changePage}
          />
        </div>
      )}
    </section>
  );
}
