import { Link } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCard from "../../components/dashboard/StatsCard";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Button from "../../components/common/Button";

const PENDING_APPROVALS = [
  {
    _id: "pnd-1",
    title: "Margalla Heights Penthouse",
    submittedBy: "Shahid · Trades Nexus",
    location: "E-11/3, Islamabad",
    priceLabel: "PKR 78,000,000",
    status: "Pending",
  },
  {
    _id: "pnd-2",
    title: "Centaurus View Executive Suite",
    submittedBy: "Kamran Raza",
    location: "F-8, Islamabad",
    priceLabel: "PKR 52,000,000",
    status: "Pending",
  },
  {
    _id: "pnd-3",
    title: "Gulberg Commercial Plot",
    submittedBy: "Hina Tariq",
    location: "Gulberg Greens, Islamabad",
    priceLabel: "PKR 36,500,000",
    status: "Pending",
  },
];

export default function AdminDashboard({ user = { name: "Administrator" } }) {
  const columns = [
    {
      key: "title",
      label: "Property",
      render: (row) => (
        <div>
          <div className="tn-admin-cell-title">{row.title}</div>
          <div className="tn-admin-cell-sub">{row.location}</div>
        </div>
      ),
    },
    { key: "submittedBy", label: "Submitted By" },
    { key: "priceLabel", label: "Price" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title={`Welcome, ${user?.name || "Admin"}`}
        subtitle="Oversee users, property listings, pending approvals, inquiries, and reviews."
        actions={
          <>
            <Link to="/admin/users">
              <Button variant="outline" size="md">
                Manage Users
              </Button>
            </Link>
            <Link to="/admin/pending-properties">
              <Button variant="primary" size="md">
                Review Pending (3)
              </Button>
            </Link>
          </>
        }
      />

      <div className="tn-stats-grid">
        <StatsCard
          title="Registered Users"
          value={148}
          change="+12 this week"
          changeType="positive"
          icon="◈"
          subtitle="Buyers, sellers & agents"
        />
        <StatsCard
          title="Total Listings"
          value={64}
          change="58 active"
          changeType="positive"
          icon="❖"
          subtitle="Residential & commercial"
        />
        <StatsCard
          title="Pending Approvals"
          value={3}
          change="Needs review"
          changeType="neutral"
          icon="◷"
          subtitle="Awaiting moderation"
        />
        <StatsCard
          title="Open Inquiries"
          value={19}
          change="6 unassigned"
          changeType="neutral"
          icon="✉"
          subtitle="Tours & lead requests"
        />
      </div>

      <div className="tn-admin-panel">
        <div className="tn-admin-panel-header">
          <h2>Pending Property Approvals</h2>
          <Link to="/admin/pending-properties" className="tn-admin-panel-link">
            Open Approval Queue →
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={PENDING_APPROVALS}
          emptyTitle="No Pending Properties"
          emptyDescription="All submitted property listings have been reviewed."
        />
      </div>
    </div>
  );
}