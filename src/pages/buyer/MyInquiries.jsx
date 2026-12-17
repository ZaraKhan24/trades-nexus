import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";

const INITIAL_INQUIRIES = [
  {
    _id: "inq-101",
    propertyTitle: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    inquiryType: "Private Tour",
    date: "Dec 14, 2026",
    status: "Scheduled",
    notes: "Requested afternoon walkthrough at E-11/3 with payment schedule.",
  },
  {
    _id: "inq-102",
    propertyTitle: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    inquiryType: "Pricing & Floor Plan",
    date: "Dec 10, 2026",
    status: "Pending",
    notes: "Asking about terrace dimensions and maintenance charges.",
  },
  {
    _id: "inq-103",
    propertyTitle: "IK Corporate Commercial Suite",
    location: "E-11/3, Islamabad",
    inquiryType: "Investment Inquiry",
    date: "Dec 04, 2026",
    status: "Resolved",
    notes: "Received commercial lease & yield breakdown from Trades Nexus.",
  },
];

const FILTER_TABS = ["All", "Scheduled", "Pending", "Resolved"];

export default function MyInquiries() {
  const [inquiries] = useState(INITIAL_INQUIRIES);
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const visibleInquiries = useMemo(() => {
    if (statusFilter === "All") return inquiries;
    return inquiries.filter(
      (item) => item.status.toLowerCase() === statusFilter.toLowerCase()
    );
  }, [inquiries, statusFilter]);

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
    { key: "inquiryType", label: "Type" },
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
            setSelectedInquiry(row);
          }}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="tn-buyer-page">
      <DashboardHeader
        breadcrumb="Buyer Portal"
        title="My Inquiries & Viewings"
        subtitle="Review status updates on your tour bookings and property inquiries."
        actions={
          <Link to="/contact?tour=private">
            <Button variant="primary" size="md">
              + New Viewing Request
            </Button>
          </Link>
        }
      />

      <div className="tn-buyer-filter-bar">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tn-buyer-filter-btn ${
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
        onRowClick={(row) => setSelectedInquiry(row)}
        emptyTitle="No Inquiries Found"
        emptyDescription="No viewing or property inquiries match the selected status."
      />

      <Modal
        isOpen={Boolean(selectedInquiry)}
        onClose={() => setSelectedInquiry(null)}
        title={selectedInquiry?.propertyTitle || "Inquiry Details"}
        subtitle={selectedInquiry?.location || ""}
        size="md"
      >
        {selectedInquiry && (
          <div className="tn-buyer-modal-detail">
            <div className="tn-buyer-modal-row">
              <span>Request Type</span>
              <strong>{selectedInquiry.inquiryType}</strong>
            </div>
            <div className="tn-buyer-modal-row">
              <span>Date</span>
              <strong>{selectedInquiry.date}</strong>
            </div>
            <div className="tn-buyer-modal-row">
              <span>Status</span>
              <StatusBadge status={selectedInquiry.status} />
            </div>
            <div className="tn-buyer-modal-notes">
              <span>Notes</span>
              <p>{selectedInquiry.notes}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}