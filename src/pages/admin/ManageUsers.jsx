import { useState, useMemo } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_USERS = [
  {
    _id: "usr-1",
    name: "Shahid",
    email: "Shahid@tradesnexus.net",
    role: "seller",
    city: "Islamabad",
    status: "Active",
  },
  {
    _id: "usr-2",
    name: "Tariq Mahmood",
    email: "tariq@example.com",
    role: "buyer",
    city: "Islamabad",
    status: "Active",
  },
  {
    _id: "usr-3",
    name: "Nadia Farooq",
    email: "nadia@example.com",
    role: "seller",
    city: "Rawalpindi",
    status: "Suspended",
  },
  {
    _id: "usr-4",
    name: "Usman Ghani",
    email: "usman@example.com",
    role: "buyer",
    city: "Islamabad",
    status: "Active",
  },
];

export default function ManageUsers() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [roleFilter, setRoleFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toggleTarget, setToggleTarget] = useState(null);

  const visibleUsers = useMemo(() => {
    return users.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = u.name.toLowerCase().includes(q);
        const matchEmail = u.email.toLowerCase().includes(q);
        if (!matchName && !matchEmail) return false;
      }
      return true;
    });
  }, [users, roleFilter, searchQuery]);

  const handleConfirmStatusToggle = () => {
    if (!toggleTarget) return;
    const nextStatus = toggleTarget.status === "Active" ? "Suspended" : "Active";
    setUsers((prev) =>
      prev.map((u) => (u._id === toggleTarget._id ? { ...u, status: nextStatus } : u))
    );
    setToggleTarget(null);
  };

  const columns = [
    {
      key: "name",
      label: "User",
      render: (row) => (
        <div>
          <div className="tn-admin-cell-title">{row.name}</div>
          <div className="tn-admin-cell-sub">{row.email}</div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (row) => (
        <span className="tn-admin-role-pill">{row.role}</span>
      ),
    },
    { key: "city", label: "City" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Action",
      align: "right",
      render: (row) => (
        <Button
          variant={row.status === "Active" ? "danger" : "outline"}
          size="sm"
          onClick={() => setToggleTarget(row)}
        >
          {row.status === "Active" ? "Suspend" : "Activate"}
        </Button>
      ),
    },
  ];

  return (
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title="Manage Users"
        subtitle="Filter accounts by role, search users, and update account status."
      />

      <div className="tn-admin-toolbar">
        <div className="tn-admin-filter-bar">
          {["all", "buyer", "seller", "admin"].map((role) => (
            <button
              key={role}
              type="button"
              className={`tn-admin-filter-btn ${
                roleFilter === role ? "is-active" : ""
              }`}
              onClick={() => setRoleFilter(role)}
            >
              {role === "all" ? "All Roles" : role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="tn-admin-search-input"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <DataTable
        columns={columns}
        data={visibleUsers}
        emptyTitle="No Matching Users"
        emptyDescription="Try clearing your search filter or switching role tabs."
      />

      <ConfirmDialog
        isOpen={Boolean(toggleTarget)}
        onClose={() => setToggleTarget(null)}
        onConfirm={handleConfirmStatusToggle}
        title={
          toggleTarget?.status === "Active" ? "Suspend User" : "Activate User"
        }
        message={`Change account status for "${toggleTarget?.name || "this user"}" to ${
          toggleTarget?.status === "Active" ? "Suspended" : "Active"
        }?`}
        confirmText={toggleTarget?.status === "Active" ? "Suspend" : "Activate"}
        variant={toggleTarget?.status === "Active" ? "danger" : "primary"}
      />
    </div>
  );
}