import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ role: propRole }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Replace with useAuth() once AuthContext is connected
  let storedUser = null;
  try {
    storedUser = JSON.parse(localStorage.getItem("tn_user") || "null");
  } catch {
    storedUser = null;
  }

  const activeRole = propRole || storedUser?.role || "buyer";

  return (
    <div className="tn-dashboard-layout">
      <Sidebar
        role={activeRole}
        user={storedUser}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="tn-dashboard-main">
        <header className="tn-dashboard-topbar">
          <div className="tn-topbar-left">
            <button
              type="button"
              className="tn-sidebar-toggle"
              aria-label="Open Sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
            <span className="tn-topbar-title">
              {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} Workspace
            </span>
          </div>

          <div className="tn-topbar-right">
            <Link to="/" className="tn-topbar-home-link">
              Back to Website
            </Link>
          </div>
        </header>

        <main className="tn-dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}