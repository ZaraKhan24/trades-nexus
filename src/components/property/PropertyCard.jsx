import { Link } from "react-router-dom";
import PropertyBadge from "./PropertyBadge";

function fallbackPrice(price, currency = "PKR") {
  if (price === undefined || price === null || price === "") return "Price on Request";
  const num = Number(price);
  if (Number.isNaN(num)) return String(price);
  return `${currency} ${num.toLocaleString("en-US")}`;
}

export default function PropertyCard({
  property,
  isFavorite = false,
  onToggleFavorite,
}) {
  if (!property) return null;

  const {
    _id,
    id,
    title = "Signature Property",
    location = "Islamabad, Pakistan",
    price,
    currency = "PKR",
    propertyType = "Villa",
    purpose = "For Sale",
    bedrooms,
    bathrooms,
    area,
    areaUnit = "Marla",
    featured = false,
    images = [],
    image,
  } = property;

  const propId = _id || id || "";
  const coverImage =
    images?.[0]?.url ||
    images?.[0] ||
    image ||
    "/images/placeholders/property-placeholder.jpg";

  const formattedPrice = fallbackPrice(price, currency);

  return (
    <article className="tn-prop-card">
      <div className="tn-prop-media">
        <Link to={propId ? `/properties/${propId}` : "/properties"} className="tn-prop-img-link">
          <img
            src={coverImage}
            alt={title}
            className="tn-prop-img"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/images/placeholders/property-placeholder.jpg";
            }}
          />
        </Link>

        <div className="tn-prop-badges-top">
          {featured && <PropertyBadge label="Featured" variant="featured" />}
          <PropertyBadge label={purpose} variant="status" />
        </div>

        {onToggleFavorite && (
          <button
            type="button"
            className={`tn-prop-fav-btn ${isFavorite ? "is-active" : ""}`}
            aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(propId, property)}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        )}

        <div className="tn-prop-type-tag">
          <PropertyBadge label={propertyType} variant="type" />
        </div>
      </div>

      <div className="tn-prop-body">
        <div className="tn-prop-price-row">
          <span className="tn-prop-price">{formattedPrice}</span>
        </div>

        <h3 className="tn-prop-title">
          <Link to={propId ? `/properties/${propId}` : "/properties"}>
            {title}
          </Link>
        </h3>

        <p className="tn-prop-location">{location}</p>

        <div className="tn-prop-specs">
          {bedrooms !== undefined && bedrooms !== null && (
            <span>{bedrooms} Beds</span>
          )}
          {bathrooms !== undefined && bathrooms !== null && (
            <span>{bathrooms} Baths</span>
          )}
          {area && (
            <span>
              {area} {areaUnit}
            </span>
          )}
        </div>

        <div className="tn-prop-footer">
          <Link
            to={propId ? `/properties/${propId}` : "/properties"}
            className="tn-prop-view-link"
          >
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}