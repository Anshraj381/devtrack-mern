
import { Route, Routes } from 'react-router-dom';

import AppLayout from './components/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import IssuesPage from './pages/IssuesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function PageHeading({ title }) {
  return <h1>{title}</h1>;
}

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
          element={<PageHeading title="Create issue" />}
        />

        <Route
          path="issues/:id"
          element={<PageHeading title="Issue details" />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  );
}
