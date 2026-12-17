import { useState, useMemo } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";

const INITIAL_INQUIRIES = [
  {
    _id: "ainq-1",
    senderName: "Tariq Mahmood",
    contact: "+92 300 5550192 · tariq@example.com",
    subject: "Private Tour — The Crestline Glass Villa",
    date: "Dec 16, 2026",
    status: "Pending",
    message: "Requesting private viewing at E-11/3 with payment details.",
  },
  {
    _id: "ainq-2",
    senderName: "Sana Kamran",
    contact: "+92 321 4401928 · sana@example.com",
    subject: "Project Launch Campaign Inquiry",
    date: "Dec 13, 2026",
    status: "Scheduled",
    message: "Looking to discuss marketing strategy for a new Islamabad project.",
  },
  {
    _id: "ainq-3",
    senderName: "Bilal Ahmed",
    contact: "+92 333 9012834 · bilal@example.com",
    subject: "Commercial Floor Availability",
    date: "Dec 09, 2026",
    status: "Resolved",
    message: "Inquiry addressed by Trades Nexus advisory team.",
  },
];

export default function ManageInquiries() {
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeInquiry, setActiveInquiry] = useState(null);

  const visibleInquiries = useMemo(() => {
    if (statusFilter === "All") return inquiries;
    return inquiries.filter(
      (i) => i.status.toLowerCase() === statusFilter.toLowerCase()
    );
  }, [inquiries, statusFilter]);

  const setStatus = (id, nextStatus) => {
    setInquiries((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status: nextStatus } : item))
    );
    setActiveInquiry((prev) =>
      prev && prev._id === id ? { ...prev, status: nextStatus } : prev
    );
  };

  const columns = [
    {
      key: "senderName",
      label: "Sender",
      render: (row) => (
        <div>
          <div className="tn-admin-cell-title">{row.senderName}</div>
          <div className="tn-admin-cell-sub">{row.contact}</div>
        </div>
      ),
    },
    { key: "subject", label: "Topic / Property" },
    { key: "date", label: "Date" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Details",
      align: "right",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setActiveInquiry(row);
          }}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <div className="tn-admin-page">
      <DashboardHeader
        breadcrumb="Admin Control Panel"
        title="Manage Inquiries"
        subtitle="Track incoming buyer messages, tour requests, and marketing leads."
      />

      <div className="tn-admin-filter-bar">
        {["All", "Pending", "Scheduled", "Resolved"].map((tab) => (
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
        data={visibleInquiries}
        onRowClick={(row) => setActiveInquiry(row)}
        emptyTitle="No Inquiries Found"
        emptyDescription="No platform inquiries match the selected status."
      />

      <Modal
        isOpen={Boolean(activeInquiry)}
        onClose={() => setActiveInquiry(null)}
        title={activeInquiry?.subject || "Inquiry Details"}
        subtitle={activeInquiry?.senderName || ""}
        size="md"
        footer={
          activeInquiry && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStatus(activeInquiry._id, "Scheduled")}
              >
                Mark Scheduled
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setStatus(activeInquiry._id, "Resolved")}
              >
                Mark Resolved
              </Button>
            </>
          )
        }
      >
        {activeInquiry && (
          <div className="tn-admin-modal-detail">
            <div className="tn-admin-modal-row">
              <span>Contact</span>
              <strong>{activeInquiry.contact}</strong>
            </div>
            <div className="tn-admin-modal-row">
              <span>Status</span>
              <StatusBadge status={activeInquiry.status} />
            </div>
            <div className="tn-admin-modal-notes">
              <span>Message</span>
              <p>{activeInquiry.message}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}