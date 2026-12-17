import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import PropertyGrid from "../../components/property/PropertyGrid";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";

const INITIAL_FAVORITES = [
  {
    _id: "prop-1",
    title: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    price: 95000000,
    currency: "PKR",
    propertyType: "Villa",
    purpose: "For Sale",
    bedrooms: 6,
    bathrooms: 7,
    area: 1,
    areaUnit: "Kanal",
    featured: true,
    images: ["/images/properties/villa-1.jpg"],
  },
  {
    _id: "prop-2",
    title: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    price: 68000000,
    currency: "PKR",
    propertyType: "Apartment",
    purpose: "For Sale",
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    areaUnit: "Sq. Ft.",
    featured: true,
    images: ["/images/properties/penthouse-1.jpg"],
  },
];

export default function MyFavorites() {
  const [favorites, setFavorites] = useState(INITIAL_FAVORITES);
  const [pendingRemoveId, setPendingRemoveId] = useState(null);

  const handleConfirmRemove = () => {
    if (!pendingRemoveId) return;
    setFavorites((prev) =>
      prev.filter((item) => String(item._id || item.id) !== String(pendingRemoveId))
    );
    setPendingRemoveId(null);
  };

  return (
    <div className="tn-buyer-page">
      <DashboardHeader
        breadcrumb="Buyer Portal"
        title="Saved Favorites"
        subtitle="Properties you shortlisted for comparison or private viewings."
        actions={
          <Link to="/properties">
            <Button variant="primary" size="md">
              + Add More Properties
            </Button>
          </Link>
        }
      />

      <PropertyGrid
        properties={favorites}
        favoriteIds={favorites.map((p) => p._id || p.id)}
        onToggleFavorite={(propId) => setPendingRemoveId(propId)}
        emptyTitle="No Saved Properties Yet"
        emptyDescription="Click the heart icon on any property card to save it here for quick access."
        emptyActionLabel="Browse Properties"
      />

      <ConfirmDialog
        isOpen={Boolean(pendingRemoveId)}
        onClose={() => setPendingRemoveId(null)}
        onConfirm={handleConfirmRemove}
        title="Remove from Favorites"
        message="Are you sure you want to remove this property from your saved list?"
        confirmText="Remove"
        variant="danger"
      />
    </div>
  );
}