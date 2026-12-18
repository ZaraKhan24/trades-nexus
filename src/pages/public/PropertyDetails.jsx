import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../../components/common/Button";

const FALLBACK_PROPERTIES = [
  {
    id: "prop-1",
    title: "IK Tower Executive Penthouse",
    address: "IK Tower, E-11/3, Islamabad",
    priceLabel: "PKR 8.5 Crore",
    status: "For Sale",
    category: "Signature Residence",
    badge: "Featured",
    beds: 4,
    baths: 5,
    area: "4,850 sq ft",
    parking: "3 Covered",
    description:
      "Corner executive penthouse featuring panoramic Margalla views, double-height reception lounge, private elevator lobby, and bespoke joinery.",
    features: [
      "Private Elevator Lobby",
      "Margalla Hills Terrace",
      "Smart Climate Control",
      "24/7 Concierge & Security",
      "Backup Power Generator",
      "Dedicated Servant Quarters",
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80",
    ],
    agent: {
      initials: "SH",
      name: "Shahid",
      role: "Founder & Principal Marketing Advisor",
      phone: "+92 304 8641786",
    },
  },
  {
    id: "prop-2",
    title: "F-7/2 Courtyard Villa",
    address: "Street 14, Sector F-7/2, Islamabad",
    priceLabel: "PKR 16.0 Crore",
    status: "For Sale",
    category: "Villa",
    badge: "Verified",
    beds: 6,
    baths: 7,
    area: "1 Kanal",
    parking: "4 Cars",
    description:
      "Architectural villa with travertine stone facade, landscaped courtyard, heated lap pool, and private home office suites.",
    features: [
      "Landscaped Courtyard",
      "Imported Kitchen Appliances",
      "Home Theatre Suite",
      "Solar Hybrid Ready",
      "Gated Sector Access",
      "Driver & Staff Block",
    ],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    ],
    agent: {
      initials: "TN",
      name: "Residential & Villa Desk",
      role: "Signature Homes & Private Viewings",
      phone: "+92 304 8641786",
    },
  },
];

export default function PropertyDetails() {
  const { id } = useParams();

  const property = useMemo(() => {
    return (
      FALLBACK_PROPERTIES.find((item) => item.id === id) ||
      FALLBACK_PROPERTIES[0]
    );
  }, [id]);

  const images = property.images?.length ? property.images : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    preferredDate: "",
    notes: "",
  });

  useEffect(() => {
    setActiveIndex(0);
    setSubmitted(false);
  }, [property.id]);

  const handlePrev = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="tn-public-page tn-property-details-page">
      {/* Breadcrumb */}
      <div className="tn-container tn-breadcrumb-bar">
        <Link to="/properties" className="tn-back-link">
           Back to Properties
        </Link>
      </div>

      <main className="tn-container tn-pd-main">
        {/* Header */}
        <header className="tn-pd-header">
          <div>
            <div className="tn-pd-tags">
              <span className="tn-pd-tag tn-pd-tag--dark">{property.status}</span>
              <span className="tn-pd-tag tn-pd-tag--gold">{property.category}</span>
              {property.badge && (
                <span className="tn-pd-tag tn-pd-tag--soft">{property.badge}</span>
              )}
            </div>
            <h1 className="tn-pd-title">{property.title}</h1>
            <p className="tn-pd-address">{property.address}</p>
          </div>

          <div className="tn-pd-price-box">
            <span className="tn-pd-price-label">Asking Price</span>
            <strong className="tn-pd-price-value">{property.priceLabel}</strong>
          </div>
        </header>

        {/* Gallery Card */}
        <section className="tn-pd-gallery-card" aria-label="Property gallery">
          <div className="tn-pd-stage">
            <div className="tn-pd-image-placeholder">Loading preview...</div>

            {images[activeIndex] && (
              <img
                src={images[activeIndex]}
                alt={`${property.title} view ${activeIndex + 1}`}
                className="tn-pd-main-img"
              />
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="tn-pd-nav-btn tn-pd-nav-btn--prev"
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="tn-pd-nav-btn tn-pd-nav-btn--next"
                  aria-label="Next image"
                >
                  ›
                </button>
                <span className="tn-pd-counter">
                  {activeIndex + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="tn-pd-thumbs">
              {images.map((src, idx) => (
                <button
                  key={src + idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`tn-pd-thumb ${idx === activeIndex ? "is-active" : ""}`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={src} alt={`${property.title} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Body Grid */}
        <div className="tn-pd-body-grid">
          <div className="tn-pd-left-col">
            <div className="tn-pd-specs-row">
              <div className="tn-pd-spec-box">
                <span>Bedrooms</span>
                <strong>{property.beds} Beds</strong>
              </div>
              <div className="tn-pd-spec-box">
                <span>Bathrooms</span>
                <strong>{property.baths} Baths</strong>
              </div>
              <div className="tn-pd-spec-box">
                <span>Area</span>
                <strong>{property.area}</strong>
              </div>
              <div className="tn-pd-spec-box">
                <span>Parking</span>
                <strong>{property.parking}</strong>
              </div>
            </div>

            <article className="tn-pd-dark-panel">
              <h2>Overview</h2>
              <p>{property.description}</p>
            </article>

            <article className="tn-pd-dark-panel">
              <h2>Key Features &amp; Amenities</h2>
              <ul className="tn-pd-features-grid">
                {property.features.map((feature) => (
                  <li key={feature}>
                    <span className="tn-pd-star" aria-hidden="true">
                      ✦
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <aside className="tn-pd-aside">
            <div className="tn-pd-viewing-card">
              <h2>Schedule a Viewing</h2>
              <p>
                Coordinate a private walkthrough or request full documentation
                from our Islamabad advisory desk.
              </p>

              <div className="tn-pd-agent-box">
                <div className="tn-pd-agent-avatar">
                  {property.agent.initials}
                </div>
                <div>
                  <strong>{property.agent.name}</strong>
                  <span>{property.agent.role}</span>
                </div>
              </div>

              <button
                type="button"
                className="tn-pd-gold-btn"
                onClick={() => {
                  setSubmitted(false);
                  setIsModalOpen(true);
                }}
              >
                Request Private Viewing
              </button>

              <button
                type="button"
                className={`tn-pd-save-btn ${isSaved ? "is-saved" : ""}`}
                onClick={() => setIsSaved((prev) => !prev)}
              >
                {isSaved ? "Saved to Favorites" : "Save Property"}
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Viewing Inquiry Modal */}
      {isModalOpen && (
        <div
          className="tn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule private viewing"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999,
            display: "grid",
            placeItems: "center",
            padding: 20,
            background: "rgba(10, 8, 6, 0.78)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div
            className="tn-pd-dark-panel"
            style={{ width: "100%", maxWidth: 480 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <h2 style={{ margin: 0 }}>Book Viewing · {property.title}</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="tn-pd-save-btn"
                style={{ width: "auto", padding: "5px 10px", margin: 0 }}
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="tn-modal-success">
                <h4>Viewing Request Received</h4>
                <p>
                  Our team at IK Tower, E-11/3 will reach out shortly to confirm
                  your appointment for <strong>{property.title}</strong>.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  Done
                </Button>
              </div>
            ) : (
              <form className="tn-form" onSubmit={handleInquirySubmit}>
                <div className="tn-field">
                  <label htmlFor="pd-name" className="tn-label">
                    Full Name
                  </label>
                  <input
                    id="pd-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="tn-textarea"
                    style={{ minHeight: "auto", resize: "none" }}
                  />
                </div>

                <div className="tn-field">
                  <label htmlFor="pd-phone" className="tn-label">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="pd-phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, phone: e.target.value }))
                    }
                    placeholder="+92 304 8641786"
                    className="tn-textarea"
                    style={{ minHeight: "auto", resize: "none" }}
                  />
                </div>

                <div className="tn-field">
                  <label htmlFor="pd-date" className="tn-label">
                    Preferred Date
                  </label>
                  <input
                    id="pd-date"
                    type="date"
                    value={formState.preferredDate}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="tn-textarea"
                    style={{ minHeight: "auto", resize: "none" }}
                  />
                </div>

                <div className="tn-field">
                  <label htmlFor="pd-notes" className="tn-label">
                    Notes or Questions
                  </label>
                  <textarea
                    id="pd-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, notes: e.target.value }))
                    }
                    placeholder="Preferred time slot, financing details, or tour questions..."
                    className="tn-textarea"
                  />
                </div>

                <button type="submit" className="tn-pd-gold-btn" style={{ marginBottom: 0 }}>
                  Confirm Viewing Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}