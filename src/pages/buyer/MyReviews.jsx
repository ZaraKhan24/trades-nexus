import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_REVIEWS = [
  {
    _id: "rev-1",
    propertyTitle: "The Crestline Glass Villa",
    rating: "5.0 ★",
    comment:
      "Well-organized private walkthrough and transparent details from the Trades Nexus team.",
    date: "Dec 12, 2026",
    status: "Published",
  },
  {
    _id: "rev-2",
    propertyTitle: "Nexus Sky Penthouse",
    rating: "4.5 ★",
    comment:
      "Prime location in F-7 with clear floor plan guidance and timely follow-up.",
    date: "Dec 02, 2026",
    status: "Pending",
  },
];

export default function MyReviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = () => {
    if (!deleteTarget) return;
    setReviews((prev) => prev.filter((r) => r._id !== deleteTarget._id));
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: "propertyTitle",
      label: "Property",
      render: (row) => (
        <div>
          <div className="tn-buyer-cell-title">{row.propertyTitle}</div>
          <div className="tn-buyer-cell-sub">{row.comment}</div>
        </div>
      ),
    },
    { key: "rating", label: "Rating" },
    { key: "date", label: "Date" },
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
          variant="danger"
          size="sm"
          onClick={() => setDeleteTarget(row)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="tn-buyer-page">
      <DashboardHeader
        breadcrumb="Buyer Portal"
        title="My Reviews"
        subtitle="Manage feedback you shared on properties and viewing experiences."
      />

      <DataTable
        columns={columns}
        data={reviews}
        emptyTitle="No Reviews Submitted"
        emptyDescription="After visiting a property, your submitted feedback will appear here."
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Review"
        message={`Remove your review for "${deleteTarget?.propertyTitle || "this property"}"?`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}