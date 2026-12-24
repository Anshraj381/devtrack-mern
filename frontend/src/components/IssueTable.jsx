
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import IssueBadge from './IssueBadge.jsx';
import { formatDate } from '../utils/formatDate.js';

export default function IssueTable({ issues }) {
  return (
    <div className="table-container">
      <table className="issues-table">
        <thead>
          <tr>
            <th scope="col">Issue</th>
            <th scope="col">Status</th>
            <th scope="col">Priority</th>
            <th scope="col">Created</th>
            <th scope="col">Action</th>
          </tr>
        </thead>

        <tbody>
          {issues.map(issue => (
            <tr key={issue._id}>
              <td className="issue-title-cell">
                <Link
                  className="issue-title-link"
                  to={`/issues/${issue._id}`}
                >
                  {issue.title}
                </Link>

                <p className="table-description">
                  {issue.description}
                </p>
              </td>

              <td>
                <IssueBadge
                  type="status"
                  value={issue.status}
                />
              </td>

              <td>
                <IssueBadge
                  type="priority"
                  value={issue.priority}
                />
              </td>

              <td className="date-cell">
                {formatDate(issue.createdAt)}
              </td>

              <td>
                <Link
                  className="text-link"
                  to={`/issues/${issue._id}`}
                  aria-label={`View ${issue.title}`}
                >
                  View
                  <ArrowRight size={15} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
