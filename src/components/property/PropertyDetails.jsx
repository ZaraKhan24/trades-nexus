import PropertyGallery from "./PropertyGallery";
import PropertyBadge from "./PropertyBadge";
import Button from "../common/Button";

function fallbackPrice(price, currency = "PKR") {
  if (price === undefined || price === null || price === "") return "Price on Request";
  const num = Number(price);
  if (Number.isNaN(num)) return String(price);
  return `${currency} ${num.toLocaleString("en-US")}`;
}

export default function PropertyDetails({
  property,
  isFavorite = false,
  onToggleFavorite,
  onInquire,
}) {
  if (!property) return null;

  const {
    _id,
    id,
    title = "Signature Residence",
    location = "Islamabad, Pakistan",
    address,
    price,
    currency = "PKR",
    propertyType = "Villa",
    purpose = "For Sale",
    status = "Available",
    bedrooms,
    bathrooms,
    area,
    areaUnit = "Marla",
    description = "",
    features = [],
    amenities = [],
    images = [],
    agent,
  } = property;

  const propId = _id || id;
  const highlights = [...(features || []), ...(amenities || [])].filter(Boolean);

  return (
    <section className="tn-prop-details">
      {/* Top Header */}
      <div className="tn-prop-details-top">
        <div>
          <div className="tn-prop-details-badges">
            <PropertyBadge label={purpose} variant="status" />
            <PropertyBadge label={propertyType} variant="type" />
            <PropertyBadge label={status} variant="gold" />
          </div>
          <h1 className="tn-prop-details-title">{title}</h1>
          <p className="tn-prop-details-address">
            {address ? `${address}, ${location}` : location}
          </p>
        </div>

        <div className="tn-prop-details-price-box">
          <span className="tn-prop-details-price-label">Asking Price</span>
          <strong className="tn-prop-details-price">
            {fallbackPrice(price, currency)}
          </strong>
        </div>
      </div>

      {/* Gallery */}
      <PropertyGallery images={images} title={title} />

      {/* Main Content + Sidebar Inquiry Card */}
      <div className="tn-prop-details-grid">
        <div className="tn-prop-details-main">
          {/* Key Metrics */}
          <div className="tn-prop-metrics-bar">
            {bedrooms !== undefined && bedrooms !== null && (
              <div className="tn-metric-box">
                <span>Bedrooms</span>
                <strong>{bedrooms}</strong>
              </div>
            )}
            {bathrooms !== undefined && bathrooms !== null && (
              <div className="tn-metric-box">
                <span>Bathrooms</span>
                <strong>{bathrooms}</strong>
              </div>
            )}
            {area && (
              <div className="tn-metric-box">
                <span>Area</span>
                <strong>
                  {area} {areaUnit}
                </strong>
              </div>
            )}
            <div className="tn-metric-box">
              <span>Category</span>
              <strong>{propertyType}</strong>
            </div>
          </div>

          {/* Overview */}
          <div className="tn-prop-section-card">
            <h2>Overview</h2>
            <p className="tn-prop-description">
              {description ||
                "Curated by Trades Nexus with prime location advantage, refined architectural detailing, and high long-term appreciation potential."}
            </p>
          </div>

          {/* Features & Amenities */}
          {highlights.length > 0 && (
            <div className="tn-prop-section-card">
              <h2>Features &amp; Amenities</h2>
              <ul className="tn-prop-features-list">
                {highlights.map((item, idx) => (
                  <li key={`${item}-${idx}`}>
                    <span className="tn-feature-bullet">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Advisory / Inquiry Card */}
        <aside className="tn-prop-details-aside">
          <div className="tn-prop-inquiry-card">
            <h3>Schedule a Viewing</h3>
            <p>
              Connect with a Trades Nexus property advisor for floor plans,
              payment details, or a private walkthrough.
            </p>

            {agent && (
              <div className="tn-prop-agent-box">
                <div className="tn-prop-agent-avatar">
                  {(agent.name || "TN").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="tn-prop-agent-name">{agent.name || "Senior Advisor"}</div>
                  <div className="tn-prop-agent-role">
                    {agent.role || "Trades Nexus Realty"}
                  </div>
                </div>
              </div>
            )}

            <div className="tn-prop-inquiry-actions">
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => onInquire?.(property)}
              >
                Inquire Now
              </Button>

              {onToggleFavorite && (
                <Button
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => onToggleFavorite(propId, property)}
                >
                  {isFavorite ? "Saved in Favorites ♥" : "Save to Favorites ♡"}
                </Button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}