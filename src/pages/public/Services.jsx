import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const SERVICES = [
  {
    id: "srv-1",
    tag: "01 · Campaigns",
    title: "Real Estate Marketing & Lead Generation",
    description:
      "Targeted digital campaigns, buyer outreach, and high-intent inquiry funnels for residential and commercial properties.",
    deliverables: [
      "Audience & sector targeting",
      "Campaign creative & copy",
      "Qualified buyer & investor leads",
    ],
    ctaLabel: "Request Consultation",
    ctaTo: "/contact?tour=private&service=marketing",
  },
  {
    id: "srv-2",
    tag: "02 · Launches",
    title: "Project Launches & Positioning",
    description:
      "End-to-end launch strategy for new housing societies, towers, and developments across Islamabad and Rawalpindi.",
    deliverables: [
      "Launch roadmap & pricing narrative",
      "Visual showcase & pitch decks",
      "Private preview & booking flow",
    ],
    ctaLabel: "Plan a Launch",
    ctaTo: "/contact?tour=private&service=launches",
  },
  {
    id: "srv-3",
    tag: "03 · Advisory",
    title: "Property Branding & Private Viewings",
    description:
      "Editorial presentation, curated listing positioning, and scheduled private tours for signature homes and suites.",
    deliverables: [
      "Property positioning & highlights",
      "Private tour coordination",
      "Direct advisory with our team",
    ],
    ctaLabel: "Book Advisory",
    ctaTo: "/contact?tour=private&service=advisory",
  },
];

export default function Services() {
  return (
    <div className="tn-public-page tn-services-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">Trades Nexus Solutions</span>
          <h1>Real Estate Marketing &amp; Advisory Services</h1>
          <p>
            Structured marketing, project launch support, and private tour
            coordination from our office at IK Tower, E-11/3, Islamabad.
          </p>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container">
          <div className="tn-services-grid">
            {SERVICES.map((service) => (
              <article key={service.id} className="tn-service-card">
                <div className="tn-service-card-top">
                  <span className="tn-service-tag">{service.tag}</span>
                  <span className="tn-service-index">Advisory</span>
                </div>

                <h2>{service.title}</h2>
                <p>{service.description}</p>

                <ul className="tn-service-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <span className="tn-feature-bullet" aria-hidden="true">
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="tn-service-footer">
                  <Link to={service.ctaTo} className="tn-service-cta-link">
                    <Button variant="outline" size="sm">
                      {service.ctaLabel}
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tn-section tn-section--alt">
        <div className="tn-container">
          <div className="tn-cta-banner tn-services-cta-banner">
            <div className="tn-services-cta-copy">
              <span className="tn-section-kicker">Direct Connect</span>
              <h2>Ready to Market Your Property or Development?</h2>
              <p>
                Call or WhatsApp +92 304 8641786, email Shahid@tradesnexus.net,
                or visit IK Tower, E-11/3, Islamabad.
              </p>
            </div>

            <div className="tn-cta-banner-actions">
              <Link to="/properties">
                <Button variant="outline" size="lg">
                  Browse Listings
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="primary" size="lg">
                  Contact Office
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}