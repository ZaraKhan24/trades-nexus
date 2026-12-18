import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const AGENTS_HERO_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80";

const DESK_FILTERS = [
  { id: "all", label: "All Desks" },
  { id: "advisory", label: "Advisory & Launches" },
  { id: "residential", label: "Residential & Villas" },
  { id: "commercial", label: "Commercial & Campaigns" },
];

const AGENTS = [
  {
    id: "agt-1",
    desk: "advisory",
    initials: "SH",
    name: "Shahid",
    role: "Founder & Principal Marketing Advisor",
    badge: "Principal Advisor",
    focus: "Project Launches, Investor Relations & E-11/3 Advisory",
    coverage: "Islamabad · E-11/3 & New Launches",
    deskCode: "Desk 01",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
  {
    id: "agt-2",
    desk: "residential",
    initials: "TN",
    name: "Residential & Villa Desk",
    role: "Signature Homes & Private Viewings",
    badge: "Verified Desk",
    focus: "Villas, Penthouses & Sector Residences in Islamabad",
    coverage: "Islamabad · Signature Residences",
    deskCode: "Desk 02",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
  {
    id: "agt-3",
    desk: "commercial",
    initials: "CM",
    name: "Commercial & Campaign Desk",
    role: "Commercial Suites & Digital Campaigns",
    badge: "Senior Consultant Desk",
    focus: "Corporate Floors, Retail Spaces & Lead Campaigns",
    coverage: "Islamabad & Rawalpindi · Commercial",
    deskCode: "Desk 03",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
];

export default function Agents() {
  const [selectedDesk, setSelectedDesk] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAgents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return AGENTS.filter((agent) => {
      const matchesDesk = selectedDesk === "all" || agent.desk === selectedDesk;
      const matchesQuery =
        !q ||
        agent.name.toLowerCase().includes(q) ||
        agent.role.toLowerCase().includes(q) ||
        agent.focus.toLowerCase().includes(q) ||
        agent.coverage.toLowerCase().includes(q);
      return matchesDesk && matchesQuery;
    });
  }, [selectedDesk, searchTerm]);

  return (
    <div className="tn-public-page tn-agents-page">
      {/* Animated Hero Banner */}
      <header className="tn-page-banner tn-agents-hero">
        <div className="tn-agents-hero-media" aria-hidden="true">
          <img
            src={AGENTS_HERO_IMAGE}
            alt="Trades Nexus real estate advisors and modern architecture"
            className="tn-agents-hero-img"
          />
          <div className="tn-agents-hero-overlay" />
        </div>

        <div className="tn-container tn-agents-hero-inner">
          <div className="tn-agents-hero-content">
            <span className="tn-section-kicker tn-agt-anim-up">
              Trades Nexus Team
            </span>
            <h1 className="tn-agt-anim-up tn-agt-delay-1">
              Advisors &amp; Marketing Specialists
            </h1>
            <p className="tn-agt-anim-up tn-agt-delay-2">
              Connect directly with our team at IK Tower, E-11/3, Islamabad for
              private viewings, listings, and campaign support.
            </p>
          </div>

          <div className="tn-agents-hero-stats tn-agt-anim-up tn-agt-delay-2">
            <div className="tn-agt-stat-pill">
              <strong>IK Tower, E-11/3</strong>
              <span>Islamabad Advisory Hub</span>
            </div>
            <div className="tn-agt-stat-pill">
              <strong>3 Dedicated Desks</strong>
              <span>Advisory · Villas · Commercial</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Agents Body */}
      <section className="tn-section tn-agents-body-section">
        <div className="tn-container">
          {/* Filter & Search Toolbar */}
          <div className="tn-agents-toolbar">
            <div className="tn-agents-filter-pills" role="group" aria-label="Filter advisory desks">
              {DESK_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDesk(item.id)}
                  className={`tn-agents-filter-btn ${
                    selectedDesk === item.id ? "is-active" : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="tn-agents-search-box">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search advisor, desk, or sector..."
                aria-label="Search advisors or desks"
                className="tn-agents-search-input"
              />
            </div>
          </div>

          {/* Agents Cards Grid */}
          {filteredAgents.length > 0 ? (
            <div className="tn-agents-grid">
              {filteredAgents.map((agent, idx) => (
                <article
                  key={agent.id}
                  className="tn-agent-card tn-agt-anim-up"
                  style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
                >
                  <div className="tn-agent-card-top-bar">
                    <span className="tn-agent-badge">{agent.badge}</span>
                    <span className="tn-agent-desk-code">{agent.deskCode}</span>
                  </div>

                  <div className="tn-agent-top">
                    <div className="tn-agent-avatar">{agent.initials}</div>
                    <div>
                      <h2>{agent.name}</h2>
                      <span className="tn-agent-role">{agent.role}</span>
                    </div>
                  </div>

                  <p className="tn-agent-focus">{agent.focus}</p>

                  <div className="tn-agent-coverage">
                    <span>Coverage</span>
                    <strong>{agent.coverage}</strong>
                  </div>

                  <div className="tn-agent-meta">
                    <a href={`mailto:${agent.email}`}>{agent.email}</a>
                    <a href="tel:+923048641786">{agent.phone}</a>
                  </div>

                  <div className="tn-agent-actions">
                    <Link
                      to={`/contact?tour=private&advisor=${encodeURIComponent(
                        agent.name
                      )}`}
                    >
                      <Button variant="primary" size="sm" fullWidth>
                        Book Private Tour
                      </Button>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="tn-agents-empty">
              <h3>No matching advisor or desk found</h3>
              <p>Try clearing your search or switching back to All Desks.</p>
              <button
                type="button"
                className="tn-agents-reset-btn"
                onClick={() => {
                  setSelectedDesk("all");
                  setSearchTerm("");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="tn-section tn-section--alt">
        <div className="tn-container">
          <div className="tn-cta-banner tn-agents-cta-banner">
            <div className="tn-agents-cta-copy">
              <span className="tn-section-kicker">Direct Desk Access</span>
              <h2>Need Immediate Guidance on a Listing or Launch?</h2>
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