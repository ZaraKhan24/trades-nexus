import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_PENDING = [
  {
    _id: "pnd-1",
    title: "Margalla Heights Penthouse",
    location: "E-11/3, Islamabad",
    ownerName: "Shahid · Trades Nexus",
    priceLabel: "PKR 78,000,000",
    submittedAt: "Dec 16, 2026",
    status: "Pending",
  },
  {
    _id: "pnd-2",
    title: "Centaurus View Executive Suite",
    location: "F-8, Islamabad",
    ownerName: "Kamran Raza",
    priceLabel: "PKR 52,000,000",
    submittedAt: "Dec 15, 2026",
    status: "Pending",
  },
  {
    _id: "pnd-3",
    title: "Gulberg Commercial Plot",
    location: "Gulberg Greens, Islamabad",
    ownerName: "Hina Tariq",
    priceLabel: "PKR 36,500,000",
    submittedAt: "Dec 14, 2026",
    status: "Pending",
  },
];

export default function PendingProperties() {
  const [queue, setQueue] = useState(INITIAL_PENDING);
  const [decision, setDecision] = useState(null); // { item, action: 'approve' | 'reject' }

  const handleConfirmDecision = () => {
    if (!decision?.item) return;
    setQueue((prev) => prev.filter((item) => item._id !== decision.item._id));
    setDecision(null);
  };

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
    { key: "ownerName", label: "Submitted By" },
    { key: "priceLabel", label: "Price" },
    { key: "submittedAt", label: "Submitted" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Moderation",
      align: "right",
      render: (row) => (
        <div className="tn-admin-row-actions">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setDecision({ item: row, action: "approve" })}
          >
            Approve
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setDecision({ item: row, action: "reject" })}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title="Pending Property Approvals"
        subtitle="Review newly submitted properties before they go live on the public marketplace."
      />

      <DataTable
        columns={columns}
        data={queue}
        emptyTitle="Approval Queue Clear"
        emptyDescription="There are no pending properties waiting for approval right now."
      />

      <ConfirmDialog
        isOpen={Boolean(decision)}
        onClose={() => setDecision(null)}
        onConfirm={handleConfirmDecision}
        title={
          decision?.action === "approve"
            ? "Approve Property Listing"
            : "Reject Property Listing"
        }
        message={
          decision?.action === "approve"
            ? `Approve "${decision?.item?.title}" and publish it to public listings?`
            : `Reject "${decision?.item?.title}" and remove it from the pending queue?`
        }
        confirmText={decision?.action === "approve" ? "Approve" : "Reject"}
        variant={decision?.action === "approve" ? "primary" : "danger"}
      />
    </div>
  );
}