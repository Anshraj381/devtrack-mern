
import { useEffect, useRef } from 'react';
import {
  Bug,
  LayoutDashboard,
  List,
  Plus,
} from 'lucide-react';

import {
  Link,
  NavLink,
  Outlet,
  useLocation,
} from 'react-router-dom';

export default function AppLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      mainRef.current?.focus();
    }
  }, [pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <aside className="sidebar">
        <Link className="brand" to="/">
          <Bug size={26} aria-hidden="true" />
          DevTrack
        </Link>

        <p className="sidebar-subtitle">
          Developer Workspace
        </p>

        <p className="nav-label">WORKSPACE</p>

        <nav
          className="sidebar-nav"
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            <LayoutDashboard
              size={18}
              aria-hidden="true"
            />
            Dashboard
          </NavLink>

          <NavLink to="/issues" end>
            <List size={18} aria-hidden="true" />
            All issues
          </NavLink>

          <NavLink to="/issues/new" end>
            <Plus size={18} aria-hidden="true" />
            Create issue
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <span>DevTrack v1.0</span>
          <small>Developer Issue Tracker</small>
        </div>
      </aside>

      <main
        className="main-content"
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
}

