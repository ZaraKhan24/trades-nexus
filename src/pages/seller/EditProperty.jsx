import { useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import PropertyForm from "../../components/forms/PropertyForm";
import Button from "../../components/common/Button";

const EXISTING_PROPERTIES = {
  "prop-1": {
    _id: "prop-1",
    title: "The Crestline Glass Villa",
    propertyType: "villa",
    purpose: "sale",
    price: 95000000,
    currency: "PKR",
    location: "E-11/3, Islamabad",
    address: "Street 14, Sector E-11/3",
    area: 1,
    areaUnit: "Kanal",
    bedrooms: 6,
    bathrooms: 7,
    description:
      "Contemporary residence in E-11/3 with landscaped outdoor living and high-privacy architecture.",
    features: ["Private Pool", "Smart Lighting", "Servant Quarters", "24/7 Security"],
    images: ["/images/properties/villa-1.jpg"],
    featured: true,
  },
};

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const initialData = useMemo(
    () =>
      EXISTING_PROPERTIES[id] || {
        ...EXISTING_PROPERTIES["prop-1"],
        _id: id || "prop-1",
      },
    [id]
  );

  const handleUpdateProperty = (payload) => {
    setSaving(true);
    setSuccessMsg("");

    setTimeout(() => {
      setSaving(false);
      setSuccessMsg("Property details updated.");
      console.log("Updated property payload:", id, payload);
      navigate("/seller/properties");
    }, 350);
  };

  return (
    <div className="tn-seller-page">
      <DashboardHeader
        breadcrumb="Seller & Agent Portal"
        title={`Edit Property · ${initialData.title}`}
        subtitle="Update listing details, pricing, features, or gallery links."
        actions={
          <Link to="/seller/properties">
            <Button variant="ghost" size="md">
              ← Back to My Properties
            </Button>
          </Link>
        }
      />

      {successMsg && (
        <div className="tn-form-alert tn-form-alert--success" role="status">
          {successMsg}
        </div>
      )}

      <div className="tn-seller-panel tn-seller-form-card">
        <PropertyForm
          initialValues={initialData}
          onSubmit={handleUpdateProperty}
          loading={saving}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}