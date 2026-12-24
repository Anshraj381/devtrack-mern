
import {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
} from '../utils/issueConstants.js';

export default function IssueBadge({
  type,
  value,
}) {
  const options =
    type === 'status'
      ? ISSUE_STATUSES
      : ISSUE_PRIORITIES;

  const label =
    options.find(option => option.value === value)
      ?.label ?? value;

  return (
    <span className={`issue-badge ${type}-${value}`}>
      {label}
    </span>
  );
}
