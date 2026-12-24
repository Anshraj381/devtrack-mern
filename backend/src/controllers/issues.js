
import Issue, { issueFields } from '../models/Issue.js';

import {
  validateIssueCreate,
  validateIssuePatch,
} from '../validation/issues.js';

import { RequestValidationError } from '../middleware/errorHandler.js';

const queryFields = new Set([
  'q', 'status', 'priority', 'sort', 'page', 'limit'
]);

const sortOrders = {
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  'recently-updated': { updatedAt: -1, _id: -1 },
};

function invalidQuery(field, message) {
  throw new RequestValidationError([{ field, message }]);
}

function parsePositiveInteger(value, field, maximum) {
  const number = Number(value);

  if (
    !/^[1-9]\d*$/.test(value) ||
    !Number.isSafeInteger(number) ||
    number > maximum
  ) {
    invalidQuery(
      field,
      `Must be a whole number from 1 to ${maximum}.`
    );
  }

  return number;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseListQuery(query) {
  for (const [field, value] of Object.entries(query)) {
    if (!queryFields.has(field)) {
      invalidQuery(field, 'Unknown query parameter.');
    }

    if (typeof value !== 'string') {
      invalidQuery(field, 'Provide a single value.');
    }
  }

  const {
    q = '',
    status,
    priority,
    sort = 'newest',
    page = '1',
    limit = '20',
  } = query;

  const search = q.trim();

  if (search.length > 120) {
    invalidQuery('q', 'Must be at most 120 characters.');
  }

  if (!Object.hasOwn(sortOrders, sort)) {
    invalidQuery(
      'sort',
      'Must be one of: newest, oldest, recently-updated.'
    );
  }

  const pageNumber = parsePositiveInteger(
    page, 'page', Number.MAX_SAFE_INTEGER
  );

  const pageSize = parsePositiveInteger(limit, 'limit', 100);
  const skip = (pageNumber - 1) * pageSize;

  if (!Number.isSafeInteger(skip)) {
    invalidQuery('page', 'Page is too large for the requested limit.');
  }

  const filter = {};

  for (const [field, value] of Object.entries({ status, priority })) {
    if (value === undefined) {
      continue;
    }

    const allowed = issueFields[field].enum;

    if (!allowed.includes(value)) {
      invalidQuery(field, `Must be one of: ${allowed.join(', ')}.`);
    }

    filter[field] = value;
  }

  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');

    filter.$or = [
      { title: pattern },
      { description: pattern }
    ];
  }

  return {
    filter,
    order: sortOrders[sort],
    page: pageNumber,
    limit: pageSize,
    skip,
  };
}

function issueNotFound(res) {
  return res.status(404).json({
    message: 'Issue not found.'
  });
}

// CREATE
export async function createIssue(req, res) {
  const validation = validateIssueCreate(req.body);

  if (!validation.ok) {
    throw new RequestValidationError(validation.errors);
  }

  const issue = await Issue.create(validation.data);

  return res.status(201).json(issue);
}

// READ ALL
export async function listIssues(req, res) {
  const { filter, order, page, limit, skip } =
    parseListQuery(req.query);

  const [issues, total] = await Promise.all([
    Issue.find(filter).sort(order).skip(skip).limit(limit),
    Issue.countDocuments(filter),
  ]);

  return res.status(200).json({
    issues,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

// DASHBOARD STATISTICS
export async function getIssueStats(_req, res) {
  const [counts] = await Issue.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },

        open: {
          $sum: {
            $cond: [{ $eq: ['$status', 'open'] }, 1, 0]
          }
        },

        inProgress: {
          $sum: {
            $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0]
          }
        },

        resolved: {
          $sum: {
            $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0]
          }
        },

        highPriority: {
          $sum: {
            $cond: [{ $eq: ['$priority', 'high'] }, 1, 0]
          }
        },
      },
    },
    { $project: { _id: 0 } },
  ]);

  return res.status(200).json(counts ?? {
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    highPriority: 0,
  });
}

// READ SINGLE
export async function getIssue(req, res) {
  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    return issueNotFound(res);
  }

  return res.status(200).json(issue);
}

// UPDATE
export async function updateIssue(req, res) {
  const validation = validateIssuePatch(req.body);

  if (!validation.ok) {
    throw new RequestValidationError(validation.errors);
  }

  const issue = await Issue.findByIdAndUpdate(
    req.params.id,
    { $set: validation.data },
    {
      returnDocument: 'after',
      runValidators: true,
    }
  );

  if (!issue) {
    return issueNotFound(res);
  }

  return res.status(200).json(issue);
}

// DELETE
export async function deleteIssue(req, res) {
  const issue = await Issue.findByIdAndDelete(req.params.id);

  if (!issue) {
    return issueNotFound(res);
  }

  return res.status(204).end();
}
