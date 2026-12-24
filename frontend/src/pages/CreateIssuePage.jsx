
import {
  Link,
  useNavigate,
} from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';

import IssueForm from '../components/IssueForm.jsx';
import { api } from '../services/api.js';

export default function CreateIssuePage() {
  const navigate = useNavigate();

  async function createIssue(values) {
    const issue = await api.createIssue(values);

    navigate(`/issues/${issue._id}`, {
      replace: true,
      state: {
        message: 'Issue created successfully.',
      },
    });
  }

  return (
    <section className="form-page">
      <Link className="text-link" to="/issues">
        <ArrowLeft size={17} />
        Back to issues
      </Link>

      <header className="page-header">
        <div>
          <h1>Create Issue</h1>
          <p>
            Report a new bug or development issue.
          </p>
        </div>
      </header>

      <IssueForm onSubmit={createIssue} />
    </section>
  );
}
