import { useState, useMemo } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DataTable from "../../components/dashboard/DataTable";
import StatusBadge from "../../components/dashboard/StatusBadge";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";

const INITIAL_LEADS = [
  {
    _id: "lead-1",
    buyerName: "Tariq Mahmood",
    phone: "+92 300 5550192",
    email: "tariq@example.com",
    propertyTitle: "The Crestline Glass Villa",
    inquiryType: "Private Tour",
    date: "Dec 15, 2026",
    status: "Pending",
    message: "Interested in visiting this Saturday afternoon in E-11/3.",
  },
  {
    _id: "lead-2",
    buyerName: "Sana Kamran",
    phone: "+92 321 4401928",
    email: "sana@example.com",
    propertyTitle: "Nexus Sky Penthouse",
    inquiryType: "Pricing & Floor Plan",
    date: "Dec 12, 2026",
    status: "Scheduled",
    message: "Please share payment schedule and full floor layout.",
  },
  {
    _id: "lead-3",
    buyerName: "Bilal Ahmed",
    phone: "+92 333 9012834",
    email: "bilal@example.com",
    propertyTitle: "IK Corporate Commercial Suite",
    inquiryType: "Commercial Lease / Buy",
    date: "Dec 08, 2026",
    status: "Resolved",
    message: "Shared commercial details and follow-up call completed.",
  },
];

export default function SellerInquiries() {
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState(null);

  const visibleLeads = useMemo(() => {
    if (statusFilter === "All") return leads;
    return leads.filter(
      (item) => item.status.toLowerCase() === statusFilter.toLowerCase()
    );
  }, [leads, statusFilter]);

  const updateLeadStatus = (leadId, nextStatus) => {
    setLeads((prev) =>
      prev.map((item) =>
        item._id === leadId ? { ...item, status: nextStatus } : item
      )
    );
    setSelectedLead((prev) =>
      prev && prev._id === leadId ? { ...prev, status: nextStatus } : prev
    );
  };

  const columns = [
    {
      key: "buyerName",
      label: "Prospect",
      render: (row) => (
        <div>
          <div className="tn-seller-cell-title">{row.buyerName}</div>
          <div className="tn-seller-cell-sub">{row.phone}</div>
        </div>
      ),
    },
    { key: "propertyTitle", label: "Property" },
    { key: "inquiryType", label: "Type" },
    { key: "date", label: "Date" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Manage",
      align: "right",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedLead(row);
          }}
        >
          Open
        </Button>
      ),
    },
  ];

  return (
    <div className="tn-seller-page">
      <DashboardHeader
        breadcrumb="Seller & Agent Portal"
        title="Buyer Inquiries & Tour Requests"
        subtitle="Respond to prospects and update viewing or follow-up statuses."
      />

      <div className="tn-seller-filter-bar">
        {["All", "Pending", "Scheduled", "Resolved"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tn-seller-filter-btn ${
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
        data={visibleLeads}
        onRowClick={(row) => setSelectedLead(row)}
        emptyTitle="No Inquiries Yet"
        emptyDescription="Buyer messages and viewing requests for your properties will appear here."
      />

      <Modal
        isOpen={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        title={selectedLead?.buyerName || "Inquiry Details"}
        subtitle={selectedLead?.propertyTitle || ""}
        size="md"
        footer={
          selectedLead && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => updateLeadStatus(selectedLead._id, "Scheduled")}
              >
                Mark Scheduled
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => updateLeadStatus(selectedLead._id, "Resolved")}
              >
                Mark Resolved
              </Button>
            </>
          )
        }
      >
        {selectedLead && (
          <div className="tn-seller-modal-detail">
            <div className="tn-seller-modal-row">
              <span>Phone</span>
              <strong>{selectedLead.phone}</strong>
            </div>
            <div className="tn-seller-modal-row">
              <span>Email</span>
              <strong>{selectedLead.email}</strong>
            </div>
            <div className="tn-seller-modal-row">
              <span>Status</span>
              <StatusBadge status={selectedLead.status} />
            </div>
            <div className="tn-seller-modal-notes">
              <span>Message</span>
              <p>{selectedLead.message}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}