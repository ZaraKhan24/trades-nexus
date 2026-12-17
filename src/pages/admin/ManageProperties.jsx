import { useState, useMemo } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_ALL_PROPERTIES = [
  {
    _id: "ap-1",
    title: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    price: 95000000,
    currency: "PKR",
    featured: true,
    status: "Approved",
  },
  {
    _id: "ap-2",
    title: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    price: 68000000,
    currency: "PKR",
    featured: true,
    status: "Approved",
  },
  {
    _id: "ap-3",
    title: "Margalla Heights Penthouse",
    location: "E-11/3, Islamabad",
    price: 78000000,
    currency: "PKR",
    featured: false,
    status: "Pending",
  },
  {
    _id: "ap-4",
    title: "Old Sector Plot Listing",
    location: "G-13, Islamabad",
    price: 19500000,
    currency: "PKR",
    featured: false,
    status: "Rejected",
  },
];

export default function ManageProperties() {
  const [properties, setProperties] = useState(INITIAL_ALL_PROPERTIES);
  const [statusFilter, setStatusFilter] = useState("All");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const visibleProperties = useMemo(() => {
    if (statusFilter === "All") return properties;
    return properties.filter(
      (p) => p.status.toLowerCase() === statusFilter.toLowerCase()
    );
  }, [properties, statusFilter]);

  const toggleFeatured = (propId) => {
    setProperties((prev) =>
      prev.map((p) => (p._id === propId ? { ...p, featured: !p.featured } : p))
    );
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProperties((prev) => prev.filter((p) => p._id !== deleteTarget._id));
    setDeleteTarget(null);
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
    {
      key: "price",
      label: "Price",
      render: (row) =>
        `${row.currency} ${Number(row.price).toLocaleString("en-US")}`,
    },
    {
      key: "featured",
      label: "Featured",
      render: (row) => (
        <button
          type="button"
          className={`tn-admin-chip-btn ${row.featured ? "is-featured" : ""}`}
          onClick={() => toggleFeatured(row._id)}
        >
          {row.featured ? "★ Featured" : "☆ Standard"}
        </button>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Actions",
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
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title="Manage All Properties"
        subtitle="Toggle featured highlights, inspect listing statuses, or remove entries."
      />

      <div className="tn-admin-filter-bar">
        {["All", "Approved", "Pending", "Rejected"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tn-admin-filter-btn ${
              statusFilter === tab ? "is-active" : ""
            }`}
            onClick={() => setStatusFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={visibleProperties}
        emptyTitle="No Properties Found"
        emptyDescription="No properties match the selected status filter."
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Property"
        message={`Permanently delete "${deleteTarget?.title || "this property"}" from the platform?`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}