import { Link, NavLink, useNavigate } from "react-router-dom";

const MENU_BY_ROLE = {
  buyer: [
    { label: "Dashboard", to: "/buyer/dashboard" },
    { label: "Saved Favorites", to: "/buyer/favorites" },
    { label: "My Inquiries", to: "/buyer/inquiries" },
    { label: "My Reviews", to: "/buyer/reviews" },
    { label: "Profile", to: "/buyer/profile" },
    { label: "Settings", to: "/buyer/settings" },
  ],
  seller: [
    { label: "Dashboard", to: "/seller/dashboard" },
    { label: "My Properties", to: "/seller/properties" },
    { label: "Add Property", to: "/seller/add-property" },
    { label: "Client Inquiries", to: "/seller/inquiries" },
    { label: "Profile", to: "/seller/profile" },
    { label: "Settings", to: "/seller/settings" },
  ],
  admin: [
    { label: "Overview", to: "/admin/dashboard" },
    { label: "Pending Approvals", to: "/admin/pending-properties" },
    { label: "Manage Properties", to: "/admin/properties" },
    { label: "Manage Users", to: "/admin/users" },
    { label: "Manage Agents", to: "/admin/agents" },
    { label: "Inquiries", to: "/admin/inquiries" },
    { label: "Reviews", to: "/admin/reviews" },
    { label: "Reports", to: "/admin/reports" },
    { label: "Admin Profile", to: "/admin/profile" },
  ],
};

export default function Sidebar({ role = "buyer", user, isOpen, onClose }) {
  const navigate = useNavigate();
  const normalizedRole = role.toLowerCase();
  const links = MENU_BY_ROLE[normalizedRole] || MENU_BY_ROLE.buyer;

  const handleLogout = () => {
    localStorage.removeItem("tn_token");
    localStorage.removeItem("tn_user");
    if (onClose) onClose();
    navigate("/login");
  };

  return (
    <>
      {isOpen && <div className="tn-sidebar-backdrop" onClick={onClose} />}

      <aside className={`tn-sidebar ${isOpen ? "is-open" : ""}`}>
        <div className="tn-sidebar-header">
          <Link to="/" className="tn-sidebar-brand" onClick={onClose}>
            <span className="tn-brand-name">TN TRADES NEXUS</span>
            <span className="tn-brand-tagline">
              {normalizedRole.toUpperCase()} PORTAL
            </span>
          </Link>
        </div>

        <div className="tn-sidebar-user">
          <div className="tn-sidebar-avatar">
            {(user?.name || "TN").slice(0, 2).toUpperCase()}
          </div>
          <div className="tn-sidebar-user-info">
            <p className="tn-sidebar-user-name">{user?.name || "Member"}</p>
            <span className="tn-sidebar-user-role">{normalizedRole}</span>
          </div>
        </div>

        <nav className="tn-sidebar-nav" aria-label="Dashboard Navigation">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `tn-sidebar-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="tn-sidebar-footer">
          <Link to="/properties" className="tn-sidebar-secondary" onClick={onClose}>
            Browse Listings
          </Link>
          <button
            type="button"
            className="tn-sidebar-logout"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}