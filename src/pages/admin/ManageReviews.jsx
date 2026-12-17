import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_REVIEWS = [
  {
    _id: "arev-1",
    reviewer: "Tariq Mahmood",
    propertyTitle: "The Crestline Glass Villa",
    rating: "5.0 ★",
    comment: "Smooth private tour coordination and clear property walkthrough.",
    status: "Published",
  },
  {
    _id: "arev-2",
    reviewer: "Sana Kamran",
    propertyTitle: "Nexus Sky Penthouse",
    rating: "4.5 ★",
    comment: "Helpful response with layout details and sector guidance.",
    status: "Pending",
  },
  {
    _id: "arev-3",
    reviewer: "Anonymous Visitor",
    propertyTitle: "IK Corporate Commercial Suite",
    rating: "3.0 ★",
    comment: "Requested additional parking layout documents.",
    status: "Pending",
  },
];

export default function ManageReviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const approveReview = (revId) => {
    setReviews((prev) =>
      prev.map((r) => (r._id === revId ? { ...r, status: "Published" } : r))
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setReviews((prev) => prev.filter((r) => r._id !== deleteTarget._id));
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: "reviewer",
      label: "Reviewer & Comment",
      render: (row) => (
        <div>
          <div className="tn-admin-cell-title">
            {row.reviewer} · {row.propertyTitle}
          </div>
          <div className="tn-admin-cell-sub">{row.comment}</div>
        </div>
      ),
    },
    { key: "rating", label: "Rating" },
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
          {row.status !== "Published" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => approveReview(row._id)}
            >
              Publish
            </Button>
          )}
          <Button
            variant="danger"
            size="sm"
            onClick={() => setDeleteTarget(row)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title="Manage Reviews"
        subtitle="Publish pending user reviews or remove inappropriate feedback."
      />

      <DataTable
        columns={columns}
        data={reviews}
        emptyTitle="No Reviews to Moderate"
        emptyDescription="User-submitted reviews will appear here for moderation."
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Review"
        message={`Delete review by "${deleteTarget?.reviewer || "user"}"?`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}