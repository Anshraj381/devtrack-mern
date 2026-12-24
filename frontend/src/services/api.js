
export class ApiError extends Error {
  constructor(message, { status = 0, errors = [] } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' };
  const options = { method, headers, signal };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  let response;

  try {
    response = await fetch(`/api${path}`, options);
  } catch (error) {
    if (signal?.aborted || error?.name === 'AbortError') {
      throw error;
    }

    throw new ApiError(
      'Could not reach DevTrack. Check your connection and try again.'
    );
  }

  if (response.status === 204) {
    return undefined;
  }

  let payload;

  try {
    payload = await response.json();
  } catch (error) {
    if (signal?.aborted || error?.name === 'AbortError') {
      throw error;
    }

    if (response.ok) {
      throw new ApiError('DevTrack returned an invalid response.', {
        status: response.status,
      });
    }
  }

  if (!response.ok) {
    const message =
      typeof payload?.message === 'string'
        ? payload.message
        : `Request failed (HTTP ${response.status}).`;

    throw new ApiError(message, {
      status: response.status,
      errors: Array.isArray(payload?.errors) ? payload.errors : [],
    });
  }

  return payload;
}

function issueListPath({
  q,
  status,
  priority,
  sort,
  page,
  limit,
} = {}) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries({
    q,
    status,
    priority,
    sort,
    page,
    limit,
  })) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  }

  const query = params.toString();

  return query ? `/issues?${query}` : '/issues';
}

function issuePath(id) {
  return `/issues/${encodeURIComponent(id)}`;
}

export const api = {
  getHealth(signal) {
    return request('/health', { signal });
  },

  listIssues(filters, signal) {
    return request(issueListPath(filters), { signal });
  },

  getIssueStats(signal) {
    return request('/issues/stats', { signal });
  },

  getIssue(id, signal) {
    return request(issuePath(id), { signal });
  },

  createIssue(data) {
    return request('/issues', {
      method: 'POST',
      body: data,
    });
  },

  updateIssue(id, changes) {
    return request(issuePath(id), {
      method: 'PATCH',
      body: changes,
    });
  },

  deleteIssue(id) {
    return request(issuePath(id), {
      method: 'DELETE',
    });
  },
};
