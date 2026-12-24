
export const ISSUE_STATUSES = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'resolved', label: 'Resolved' },
];

export const ISSUE_PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const ISSUE_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'recently-updated', label: 'Recently updated' },
];

export const ISSUE_LIMITS = {
  titleMin: 3,
  titleMax: 120,
  descriptionMin: 1,
  descriptionMax: 5000,
  resolutionNotesMax: 2000,
  searchMax: 120,
  pageSize: 20,
  maxPageSize: 100,
};
