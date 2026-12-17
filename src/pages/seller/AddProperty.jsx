import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import PropertyForm from "../../components/forms/PropertyForm";
import Button from "../../components/common/Button";

export default function AddProperty() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCreateProperty = (payload) => {
    setSubmitting(true);
    setErrorMsg("");

    setTimeout(() => {
      setSubmitting(false);
      // Ready to connect with POST /api/properties
      console.log("New property payload:", payload);
      navigate("/seller/properties");
    }, 350);
  };

  return (
    <div className="tn-seller-page">
      <DashboardHeader
        breadcrumb="Seller & Agent Portal"
        title="Add New Property"
        subtitle="Create a property listing with pricing, specifications, highlights, and imagery."
        actions={
          <Link to="/seller/properties">
            <Button variant="ghost" size="md">
              ← Back to My Properties
            </Button>
          </Link>
        }
      />

      <div className="tn-seller-panel tn-seller-form-card">
        <PropertyForm
          onSubmit={handleCreateProperty}
          loading={submitting}
          serverError={errorMsg}
          submitLabel="Submit Listing"
        />
      </div>
    </div>
  );
}