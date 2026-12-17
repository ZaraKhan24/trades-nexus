import { Link } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCard from "../../components/dashboard/StatsCard";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Button from "../../components/common/Button";

const RECENT_INQUIRIES = [
  {
    _id: "inq-1",
    propertyTitle: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    type: "Private Viewing",
    date: "Dec 14, 2026",
    status: "Scheduled",
  },
  {
    _id: "inq-2",
    propertyTitle: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    type: "Price & Plan Inquiry",
    date: "Dec 10, 2026",
    status: "Pending",
  },
  {
    _id: "inq-3",
    propertyTitle: "IK Corporate Commercial Suite",
    location: "E-11/3, Islamabad",
    type: "Investment Details",
    date: "Dec 04, 2026",
    status: "Resolved",
  },
];

export default function BuyerDashboard({ user = { name: "Valued Buyer" } }) {
  const columns = [
    {
      key: "propertyTitle",
      label: "Property",
      render: (row) => (
        <div>
          <div className="tn-buyer-cell-title">{row.propertyTitle}</div>
          <div className="tn-buyer-cell-sub">{row.location}</div>
        </div>
      ),
    },
    { key: "type", label: "Request Type" },
    { key: "date", label: "Submitted" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="tn-buyer-page">
      <DashboardHeader
        breadcrumb="Buyer Portal"
        title={`Welcome, ${user?.name || "Buyer"}`}
        subtitle="Track saved properties, viewing requests, submitted reviews, and profile details."
        actions={
          <>
            <Link to="/properties">
              <Button variant="outline" size="md">
                Browse Properties
              </Button>
            </Link>
            <Link to="/contact?tour=private">
              <Button variant="primary" size="md">
                Book Private Tour
              </Button>
            </Link>
          </>
        }
      />

      <div className="tn-stats-grid">
        <StatsCard
          title="Saved Properties"
          value={4}
          change="+1 this week"
          changeType="positive"
          icon="♥"
          subtitle="Shortlisted listings"
        />
        <StatsCard
          title="Active Inquiries"
          value={3}
          change="1 tour scheduled"
          changeType="neutral"
          icon="✉"
          subtitle="Viewing & pricing requests"
        />
        <StatsCard
          title="Submitted Reviews"
          value={2}
          change="Published"
          changeType="positive"
          icon="✦"
          subtitle="Property & advisory feedback"
        />
      </div>

      <div className="tn-buyer-panel">
        <div className="tn-buyer-panel-header">
          <h2>Recent Inquiries &amp; Viewings</h2>
          <Link to="/buyer/inquiries" className="tn-buyer-panel-link">
            View All Inquiries →
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={RECENT_INQUIRIES}
          emptyTitle="No Recent Inquiries"
          emptyDescription="Explore listings and request a private tour or property details."
          emptyActionLabel="Explore Properties"
        />
      </div>
    </div>
  );
}