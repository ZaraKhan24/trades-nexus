import PropertyCard from "./PropertyCard";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

export default function PropertyGrid({
  properties = [],
  loading = false,
  favoriteIds = [],
  onToggleFavorite,
  emptyTitle = "No Properties Found",
  emptyDescription = "Try adjusting your search filters or explore all active listings.",
  emptyActionLabel = "",
  onEmptyAction,
}) {
  if (loading) {
    return <Loader text="Loading signature properties..." />;
  }

  if (!Array.isArray(properties) || properties.length === 0) {
    return (
      <EmptyState
        icon="◈"
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  const favSet = new Set(favoriteIds.map(String));

  return (
    <div className="tn-prop-grid">
      {properties.map((property, index) => {
        const key = property._id || property.id || `prop-${index}`;
        const propId = String(property._id || property.id || "");
        return (
          <PropertyCard
            key={key}
            property={property}
            isFavorite={favSet.has(propId)}
            onToggleFavorite={onToggleFavorite}
          />
        );
      })}
    </div>
  );
}