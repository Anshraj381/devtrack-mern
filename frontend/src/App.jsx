
import { Route, Routes } from 'react-router-dom';

import AppLayout from './components/AppLayout.jsx';

import DashboardPage from './pages/DashboardPage.jsx';
import IssuesPage from './pages/IssuesPage.jsx';
import CreateIssuePage from './pages/CreateIssuePage.jsx';
import IssueDetailsPage from './pages/IssueDetailsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={<DashboardPage />}
        />

        <Route
          path="issues"
          element={<IssuesPage />}
        />

        <Route
          path="issues/new"
          element={<CreateIssuePage />}
        />

        <Route
          path="issues/:id"
          element={<IssueDetailsPage />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  );
}
