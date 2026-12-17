import { Link } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCard from "../../components/dashboard/StatsCard";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Button from "../../components/common/Button";

const RECENT_LISTINGS = [
  {
    _id: "lst-1",
    title: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    priceLabel: "PKR 95,000,000",
    inquiriesCount: 14,
    status: "Approved",
  },
  {
    _id: "lst-2",
    title: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    priceLabel: "PKR 68,000,000",
    inquiriesCount: 9,
    status: "Pending",
  },
  {
    _id: "lst-3",
    title: "IK Corporate Commercial Suite",
    location: "E-11/3, Islamabad",
    priceLabel: "PKR 42,000,000",
    inquiriesCount: 6,
    status: "Approved",
  },
];

export default function SellerDashboard({ user = { name: "Property Partner" } }) {
  const columns = [
    {
      key: "title",
      label: "Property Listing",
      render: (row) => (
        <div>
          <div className="tn-seller-cell-title">{row.title}</div>
          <div className="tn-seller-cell-sub">{row.location}</div>
        </div>
      ),
    },
    { key: "priceLabel", label: "Asking Price" },
    { key: "inquiriesCount", label: "Inquiries", align: "center" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="tn-seller-page">
      <DashboardHeader
        breadcrumb="Seller & Agent Portal"
        title={`Welcome, ${user?.name || "Partner"}`}
        subtitle="Manage your active listings, review buyer inquiries, and publish new properties."
        actions={
          <>
            <Link to="/seller/inquiries">
              <Button variant="outline" size="md">
                View Inquiries
              </Button>
            </Link>
            <Link to="/seller/add-property">
              <Button variant="primary" size="md">
                + Add Property
              </Button>
            </Link>
          </>
        }
      />

      <div className="tn-stats-grid">
        <StatsCard
          title="Total Listings"
          value={8}
          change="+2 this month"
          changeType="positive"
          icon="◈"
          subtitle="Active & submitted properties"
        />
        <StatsCard
          title="Approved & Live"
          value={6}
          change="75% approval rate"
          changeType="positive"
          icon="✓"
          subtitle="Visible on marketplace"
        />
        <StatsCard
          title="Buyer Inquiries"
          value={29}
          change="5 new today"
          changeType="neutral"
          icon="✉"
          subtitle="Viewing & pricing leads"
        />
        <StatsCard
          title="Pending Review"
          value={2}
          change="Awaiting approval"
          changeType="neutral"
          icon="◷"
          subtitle="Under verification"
        />
      </div>

      <div className="tn-seller-panel">
        <div className="tn-seller-panel-header">
          <h2>Recent Property Listings</h2>
          <Link to="/seller/properties" className="tn-seller-panel-link">
            Manage All Listings →
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={RECENT_LISTINGS}
          emptyTitle="No Listings Yet"
          emptyDescription="Add your first property listing to start receiving buyer inquiries."
          emptyActionLabel="Add Property"
        />
      </div>
    </div>
  );
}