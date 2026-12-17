import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Modal from "../../components/common/Modal";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
];

const MOCK_PROPERTIES = {
  "prop-1": {
    _id: "prop-1",
    title: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    address: "Street 14, Sector E-11/3",
    price: 95000000,
    currency: "PKR",
    propertyType: "Villa",
    purpose: "For Sale",
    status: "Available",
    bedrooms: 6,
    bathrooms: 7,
    area: 1,
    areaUnit: "Kanal",
    description:
      "A contemporary architectural villa featuring floor-to-ceiling glazing, warm ambient lighting, landscaped outdoor seating, and high-privacy living spaces.",
    features: [
      "Private Pool & Deck",
      "Smart Climate & Lighting",
      "Servant Quarters",
      "24/7 Security",
      "Covered Car Porch",
      "Prime Sector Access",
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://i.pinimg.com/1200x/a5/74/94/a574944b6b62ef896afc78e4cc3c5493.jpg",
    ],
    agent: {
      name: "Shahid",
      role: "Trades Nexus Advisory",
    },
  },
  "prop-2": {
    _id: "prop-2",
    title: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    address: "Jinnah Super Enclave, Sector F-7",
    price: 68000000,
    currency: "PKR",
    propertyType: "Apartment",
    purpose: "For Sale",
    status: "Available",
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    areaUnit: "Sq. Ft.",
    description:
      "Elevated sky residence overlooking central Islamabad with a private terrace, expansive living room, and dedicated lift access.",
    features: [
      "Private Sky Terrace",
      "Central Cooling & Heating",
      "Dedicated Elevator Lobby",
      "24/7 Concierge & Security",
      "Reserved Underground Parking",
      "Prime F-7 Location",
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    ],
    agent: {
      name: "Shahid",
      role: "Trades Nexus Advisory",
    },
  },
  "prop-3": {
    _id: "prop-3",
    title: "IK Corporate Commercial Suite",
    location: "E-11/3, Islamabad",
    address: "IK Tower, Sector E-11/3",
    price: 42000000,
    currency: "PKR",
    propertyType: "Commercial",
    purpose: "For Sale",
    status: "Available",
    bedrooms: 0,
    bathrooms: 3,
    area: 2800,
    areaUnit: "Sq. Ft.",
    description:
      "Well-proportioned corporate suite at IK Tower with modern glazing, high-speed elevator access, and strong commercial visibility.",
    features: [
      "IK Tower Commercial Address",
      "Standby Power Backup",
      "High-Speed Elevators",
      "Visitor & Tenant Parking",
      "24/7 Building Management",
      "Main Road Connectivity",
    ],
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    ],
    agent: {
      name: "Shahid",
      role: "Trades Nexus Advisory",
    },
  },
  "prop-4": {
    _id: "prop-4",
    title: "Margalla Ridge Corner Plot",
    location: "DHA Phase 2, Islamabad",
    address: "Boulevard Sector, DHA Phase 2",
    price: 24000000,
    currency: "PKR",
    propertyType: "Plot",
    purpose: "For Sale",
    status: "Available",
    bedrooms: 0,
    bathrooms: 0,
    area: 10,
    areaUnit: "Marla",
    description:
      "Corner residential plot positioned near wide avenues and green belts in DHA Phase 2, ready for immediate construction planning.",
    features: [
      "Corner Plot Advantage",
      "Wide Boulevard Access",
      "Near Park & Mosque",
      "Underground Utilities",
      "Gated Sector Security",
      "Strong Resale Potential",
    ],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    agent: {
      name: "Shahid",
      role: "Trades Nexus Advisory",
    },
  },
};

function formatPrice(currency, amount) {
  return `${currency || "PKR"} ${Number(amount || 0).toLocaleString("en-US")}`;
}

export default function PropertyDetails() {
  const { id } = useParams();
  const baseProperty = MOCK_PROPERTIES[id] || {
    ...MOCK_PROPERTIES["prop-1"],
    _id: id || "prop-1",
  };

  const galleryImages =
    Array.isArray(baseProperty.images) && baseProperty.images.length > 0
      ? baseProperty.images
      : FALLBACK_IMAGES;

  const property = {
    ...baseProperty,
    images: galleryImages,
  };

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [contactInput, setContactInput] = useState({
    name: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    setActiveImgIdx(0);
  }, [id]);

  const handlePrevImage = () => {
    setActiveImgIdx((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImgIdx((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setContactInput({ name: "", phone: "", message: "" });
  };

  const initials = (property.agent?.name || "TN")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="tn-public-page tn-property-details-page">
      <div className="tn-container tn-breadcrumb-bar">
        <Link to="/properties" className="tn-back-link">
          ← Back to Properties
        </Link>
      </div>

      <section className="tn-pd-main">
        <div className="tn-container">
          {/* Header Row: Badges + Clear Dark Title + Asking Price */}
          <div className="tn-pd-header">
            <div className="tn-pd-header-left">
              <div className="tn-pd-tags">
                {property.purpose && (
                  <span className="tn-pd-tag tn-pd-tag--dark">
                    {property.purpose.toUpperCase()}
                  </span>
                )}
                {property.propertyType && (
                  <span className="tn-pd-tag tn-pd-tag--gold">
                    {property.propertyType.toUpperCase()}
                  </span>
                )}
                {property.status && (
                  <span className="tn-pd-tag tn-pd-tag--soft">
                    {property.status.toUpperCase()}
                  </span>
                )}
              </div>

              <h1 className="tn-pd-title">{property.title}</h1>
              <p className="tn-pd-address">
                {property.address
                  ? `${property.address}, ${property.location}`
                  : property.location}
              </p>
            </div>

            <div className="tn-pd-price-box">
              <span className="tn-pd-price-label">ASKING PRICE</span>
              <strong className="tn-pd-price-value">
                {formatPrice(property.currency, property.price)}
              </strong>
            </div>
          </div>

          {/* Main Image Gallery */}
          <div className="tn-pd-gallery-card">
            <div className="tn-pd-stage">
              <img
                src={galleryImages[activeImgIdx]}
                alt={`${property.title} view ${activeImgIdx + 1}`}
                className="tn-pd-main-img"
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className="tn-pd-nav-btn tn-pd-nav-btn--prev"
                    aria-label="Previous property image"
                    onClick={handlePrevImage}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="tn-pd-nav-btn tn-pd-nav-btn--next"
                    aria-label="Next property image"
                    onClick={handleNextImage}
                  >
                    ›
                  </button>
                </>
              )}

              <span className="tn-pd-counter">
                {activeImgIdx + 1} / {galleryImages.length}
              </span>
            </div>

            {galleryImages.length > 1 && (
              <div className="tn-pd-thumbs">
                {galleryImages.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className={`tn-pd-thumb ${
                      idx === activeImgIdx ? "is-active" : ""
                    }`}
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View photo ${idx + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Lower Details Grid: Left Specs/Overview/Features + Right Schedule Card */}
          <div className="tn-pd-body-grid">
            <div className="tn-pd-left-col">
              <div className="tn-pd-specs-row">
                {property.bedrooms > 0 && (
                  <div className="tn-pd-spec-box">
                    <span>Bedrooms</span>
                    <strong>{property.bedrooms}</strong>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="tn-pd-spec-box">
                    <span>Bathrooms</span>
                    <strong>{property.bathrooms}</strong>
                  </div>
                )}
                <div className="tn-pd-spec-box">
                  <span>Area</span>
                  <strong>
                    {property.area} {property.areaUnit}
                  </strong>
                </div>
                <div className="tn-pd-spec-box">
                  <span>Category</span>
                  <strong>{property.propertyType}</strong>
                </div>
              </div>

              <div className="tn-pd-dark-panel">
                <h2>Overview</h2>
                <p>{property.description}</p>
              </div>

              {Array.isArray(property.features) &&
                property.features.length > 0 && (
                  <div className="tn-pd-dark-panel">
                    <h2>Features &amp; Amenities</h2>
                    <ul className="tn-pd-features-grid">
                      {property.features.map((feat) => (
                        <li key={feat}>
                          <span className="tn-pd-star" aria-hidden="true">
                            ✦
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            <aside className="tn-pd-aside">
              <div className="tn-pd-viewing-card">
                <h2>Schedule a Viewing</h2>
                <p>
                  Connect with a Trades Nexus property advisor for floor plans,
                  payment details, or a private walkthrough.
                </p>

                <div className="tn-pd-agent-box">
                  <div className="tn-pd-agent-avatar">{initials}</div>
                  <div>
                    <strong>{property.agent?.name || "Shahid"}</strong>
                    <span>
                      {property.agent?.role || "Trades Nexus Advisory"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="tn-pd-gold-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setInquiryOpen(true);
                  }}
                >
                  Inquire Now
                </button>

                <button
                  type="button"
                  className={`tn-pd-save-btn ${
                    isFavorite ? "is-saved" : ""
                  }`}
                  onClick={() => setIsFavorite((prev) => !prev)}
                >
                  {isFavorite ? "Saved to Favorites ♥" : "Save to Favorites ♡"}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Modal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        title={`Inquire About ${property.title}`}
        subtitle="Trades Nexus · IK Tower, E-11/3, Islamabad"
        size="md"
      >
        {submitted ? (
          <div className="tn-modal-success">
            <h4>Inquiry Received</h4>
            <p>
              Thank you. Our team will reach out shortly via phone or email
              (Shahid@tradesnexus.net).
            </p>
            <Button variant="primary" onClick={() => setInquiryOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form className="tn-form" onSubmit={handleInquirySubmit}>
            <Input
              label="Your Name"
              name="name"
              required
              placeholder="Full name"
              value={contactInput.name}
              onChange={(e) =>
                setContactInput((prev) => ({ ...prev, name: e.target.value }))
              }
            />
            <Input
              label="Phone / WhatsApp"
              name="phone"
              required
              placeholder="+92 304 8641786"
              value={contactInput.phone}
              onChange={(e) =>
                setContactInput((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
            <div className="tn-field">
              <label htmlFor="tn-inq-msg" className="tn-label">
                Message
              </label>
              <textarea
                id="tn-inq-msg"
                rows={4}
                className="tn-textarea"
                placeholder="Requesting private viewing, payment plan, or details..."
                value={contactInput.message}
                onChange={(e) =>
                  setContactInput((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }))
                }
              />
            </div>
            <Button type="submit" variant="primary" fullWidth>
              Send Inquiry
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}