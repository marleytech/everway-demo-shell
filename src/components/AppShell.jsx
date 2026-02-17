import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import { getDemoUser, clearDemoUser } from "../auth/demoAuth";
import { identifyPX, resetPX } from "../px/px";

export default function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  // read current demo user from localStorage
  const user = getDemoUser();

  console.log("[DEV] AppShell render, pathname:", location.pathname, "user:", user && user.id);

  const pageName = (() => {
    if (location.pathname.startsWith("/spaces")) return "Spaces";
    if (location.pathname.startsWith("/assignments")) return "Assignments";
    if (location.pathname.startsWith("/submitted")) return "Submitted Assignments";
    if (location.pathname.startsWith("/archived")) return "Archived";
    return "Spaces";
  })();

  // sign out: reset PX (best-effort), clear user, clear session marker, navigate to login
  async function signOut() {
    try {
      await resetPX();
    } catch (e) {
      // no-op; resetPX is best-effort
      console.warn("resetPX error (ignored):", e);
    }

    clearDemoUser();
    sessionStorage.removeItem("px_last_identified");
    navigate("/login", { replace: true });
  }

  // Identify with PX on mount and on route changes.
  // Use a simple sessionStorage guard to avoid identifying the same user repeatedly in one session.
  useEffect(() => {
    const u = getDemoUser();
    if (!u) return;

    const last = sessionStorage.getItem("px_last_identified");
    if (last !== u.id) {
      identifyPX(u)
        .then(() => {
          try {
            sessionStorage.setItem("px_last_identified", u.id);
          } catch (e) {
            // ignore storage errors
          }
        })
        .catch((err) => console.warn("identifyPX error in AppShell:", err));
    } else {
      // still call identify (harmless), but don't overwrite the guard again
      identifyPX(u).catch((err) =>
        console.warn("identifyPX (no-guard) error in AppShell:", err)
      );
    }
  }, [location.pathname]); // re-run when route changes

  return (
    <div className="app-root" data-px-id="app-root">
      {/* Top Bar */}
      <div className="topbar" data-px-id="topbar">
        <div
          className="brand-mark"
          title="Demo App"
          data-px-id="brand"
        >
          ◇
        </div>

        <div
          style={{ fontSize: 13, opacity: 0.9 }}
          data-px-id="domain"
        >
          equatio.texthelp.com
        </div>

        {/* Right side */}
        <div className="ms-auto d-flex align-items-center gap-3">
          <div
            className="text-white-50"
            style={{ fontSize: 12 }}
            data-px-id="page-label"
          >
            {pageName}
          </div>

          {user && (
            <div
              className="text-white-50"
              style={{ fontSize: 12 }}
              data-px-id="user-pill"
            >
              {user.account?.name} · {user.role} · {user.email}
            </div>
          )}

          <button
            className="btn btn-sm btn-outline-light"
            onClick={signOut}
            data-px-id="signout"
          >
            Sign out
          </button>

          <div
            className="rounded-circle bg-light d-grid"
            style={{
              width: 34,
              height: 34,
              placeItems: "center",
              color: "#333",
              fontWeight: 700,
            }}
            title="Profile"
            data-px-id="profile"
          >
            {user?.email?.[0]?.toUpperCase() || "U"}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="d-flex">
        {/* Sidebar */}
        <aside className="sidebar" data-px-id="sidebar">
          <nav className="nav flex-column">
            <NavLink
              className="nav-link"
              to="/spaces"
              data-px-id="nav-spaces"
            >
              <i className="bi bi-box-seam" />
              Spaces
            </NavLink>

            <NavLink
              className="nav-link"
              to="/assignments"
              data-px-id="nav-assignments"
            >
              <i className="bi bi-journal-text" />
              Assignments
            </NavLink>

            <NavLink
              className="nav-link"
              to="/submitted"
              data-px-id="nav-submitted"
            >
              <i className="bi bi-inbox" />
              Submitted Assignments
            </NavLink>

            <NavLink
              className="nav-link"
              to="/archived"
              data-px-id="nav-archived"
            >
              <i className="bi bi-archive" />
              Archived
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="content-area" data-px-id="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
