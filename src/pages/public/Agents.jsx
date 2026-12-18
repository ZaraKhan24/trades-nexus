import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const AGENTS_HERO_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80";

const AGENTS = [
  {
    id: "agt-1",
    initials: "SH",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
    name: "Shahid",
    role: "Founder & Principal Marketing Advisor",
    tier: "PRINCIPAL ADVISOR",
    rating: "5.0",
    deskType: "advisory",
    location: "Islamabad · E-11/3",
    languages: "Urdu, English, Punjabi",
    focus: "Project Launches, Investor Relations & E-11/3 Advisory",
    saleCount: 18,
    leaseCount: 9,
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
    whatsappHref:
      "https://wa.me/923048641786?text=Hello%20Shahid%2C%20I%20would%20like%20advisory%20from%20Trades%20Nexus.",
  },
  {
    id: "agt-2",
    initials: "TN",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    name: "Residential & Villa Desk",
    role: "Signature Homes & Private Viewings",
    tier: "SUPER DESK",
    rating: "4.9",
    deskType: "residential",
    location: "Islamabad · Sectors",
    languages: "English, Urdu",
    focus: "Villas, Penthouses & Sector Residences in Islamabad",
    saleCount: 24,
    leaseCount: 11,
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
    whatsappHref:
      "https://wa.me/923048641786?text=Hello%20Residential%20Desk%2C%20I%20want%20to%20view%20villas%20in%20Islamabad.",
  },
  {
    id: "agt-3",
    initials: "CM",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
    name: "Commercial & Campaign Desk",
    role: "Commercial Suites & Digital Campaigns",
    tier: "CAMPAIGN DESK",
    rating: "4.8",
    deskType: "commercial",
    location: "Islamabad & Rawalpindi",
    languages: "English, Urdu",
    focus: "Corporate Floors, Retail Spaces & Lead Campaigns",
    saleCount: 14,
    leaseCount: 16,
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
    whatsappHref:
      "https://wa.me/923048641786?text=Hello%20Commercial%20Desk%2C%20I%20need%20commercial%20space%20details.",
  },
  {
    id: "agt-4",
    initials: "IK",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    name: "Launch & Valuation Desk",
    role: "Developer Positioning & Launch Funnels",
    tier: "ADVISORY",
    rating: "4.9",
    deskType: "advisory",
    location: "E-11/3 · IK Tower",
    languages: "English, Urdu",
    focus: "Launch Roadmaps, Pitch Decks & Investor Previews",
    saleCount: 12,
    leaseCount: 5,
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
    whatsappHref:
      "https://wa.me/923048641786?text=Hello%20Launch%20Desk%2C%20we%20are%20planning%20a%20new%20project.",
  },
];

export default function Agents() {
  const [directoryMode, setDirectoryMode] = useState("agents");
  const [query, setQuery] = useState("");
  const [deskType, setDeskType] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [showAll, setShowAll] = useState(true);

  const filteredAgents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = AGENTS.filter((agent) => {
      const matchesMode =
        directoryMode === "agents" || agent.deskType !== "advisory" || agent.id === "agt-1";
      const matchesType = deskType === "all" || agent.deskType === deskType;
      const matchesLang =
        languageFilter === "all" ||
        agent.languages.toLowerCase().includes(languageFilter.toLowerCase());
      const matchesQuery =
        !q ||
        agent.name.toLowerCase().includes(q) ||
        agent.role.toLowerCase().includes(q) ||
        agent.location.toLowerCase().includes(q) ||
        agent.focus.toLowerCase().includes(q);
      return matchesMode && matchesType && matchesLang && matchesQuery;
    });
    return showAll ? list : list.slice(0, 2);
  }, [directoryMode, query, deskType, languageFilter, showAll]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowAll(true);
  };

  return (
    <div className="tn-public-page tn-agents-page tn-agents-directory-page">
      {/* Hero Banner with Centered Multi-Field Search Bar */}
      <header className="tn-agt-dir-hero">
        <img
          src={AGENTS_HERO_IMAGE}
          alt="Trades Nexus advisory team and real estate consultation"
          className="tn-agt-dir-hero-bg"
        />
        <div className="tn-agt-dir-hero-scrim" />

        <div className="tn-container tn-agt-dir-hero-inner">
          <span className="tn-section-kicker tn-agt-anim-up">
            IK Tower · E-11/3 · Islamabad
          </span>
          <h1 className="tn-agt-anim-up tn-agt-delay-1">
            Find your advisor to find a property
          </h1>

          <form className="tn-agt-search-panel tn-agt-anim-up tn-agt-delay-2" onSubmit={handleSearchSubmit}>
            <div className="tn-agt-search-top">
              <div className="tn-agt-mode-tabs" role="tablist" aria-label="Directory type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={directoryMode === "agents"}
                  className={`tn-agt-mode-tab ${directoryMode === "agents" ? "is-active" : ""}`}
                  onClick={() => setDirectoryMode("agents")}
                >
                  Advisors
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={directoryMode === "desks"}
                  className={`tn-agt-mode-tab ${directoryMode === "desks" ? "is-active" : ""}`}
                  onClick={() => setDirectoryMode("desks")}
                >
                  Desks
                </button>
              </div>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter sector, location, or advisor name"
                aria-label="Enter sector, location, or advisor name"
                className="tn-agt-main-input"
              />
            </div>

            <div className="tn-agt-search-bottom">
              <select
                value={deskType}
                onChange={(e) => setDeskType(e.target.value)}
                aria-label="Specialization"
                className="tn-agt-select"
              >
                <option value="all">All specializations</option>
                <option value="residential">Residential &amp; Villas</option>
                <option value="commercial">Commercial &amp; Suites</option>
                <option value="advisory">Launches &amp; Advisory</option>
              </select>

              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                aria-label="Language"
                className="tn-agt-select"
              >
                <option value="all">All languages</option>
                <option value="English">English</option>
                <option value="Urdu">Urdu</option>
                <option value="Punjabi">Punjabi</option>
              </select>

              <button type="submit" className="tn-agt-search-submit" aria-label="Search advisors">
                Search
              </button>
            </div>
          </form>
        </div>
      </header>

      {/* Main Directory Body */}
      <section className="tn-section tn-agt-dir-body">
        <div className="tn-container">
          {/* Featured Banner Strip */}
          <div className="tn-agt-spotlight-strip">
            <div className="tn-agt-spotlight-copy">
              <h2>List or launch with Trades Nexus specialists</h2>
              <p>
                Connect with verified desks at IK Tower, E-11/3 for private
                viewings, campaign funnels, and investor outreach.
              </p>
              <Link to="/contact?tour=private">
                <Button variant="primary" size="sm">
                  Book Private Tour
                </Button>
              </Link>
            </div>

            <div className="tn-agt-spotlight-badge-box" aria-hidden="true">
              <span className="tn-agt-spotlight-seal">TN</span>
              <div>
                <strong>Verified Desks</strong>
                <span>Islamabad · Rawalpindi</span>
              </div>
            </div>
          </div>

          {/* 2-Column Directory Cards */}
          {filteredAgents.length > 0 ? (
            <div className="tn-agt-dir-grid">
              {filteredAgents.map((agent) => (
                <article key={agent.id} className="tn-agt-dir-card">
                  <div className="tn-agt-photo-col">
                    <img
                      src={agent.photo}
                      alt={agent.name}
                      className="tn-agt-photo"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="tn-agt-photo-initials">{agent.initials}</span>
                  </div>

                  <div className="tn-agt-info-col">
                    <div className="tn-agt-card-header">
                      <div>
                        <h2>{agent.name}</h2>
                        <p className="tn-agt-role">{agent.role}</p>
                      </div>
                      <span className="tn-agt-office-tag">TN · E-11/3</span>
                    </div>

                    <div className="tn-agt-chips">
                      <span className="tn-agt-chip tn-agt-chip--gold">
                        ★ {agent.tier}
                      </span>
                      <span className="tn-agt-chip">★ {agent.rating}</span>
                    </div>

                    <dl className="tn-agt-specs">
                      <div>
                        <dt>Desk</dt>
                        <dd>{agent.location}</dd>
                      </div>
                      <div>
                        <dt>Languages</dt>
                        <dd>{agent.languages}</dd>
                      </div>
                    </dl>

                    <p className="tn-agt-focus-note">{agent.focus}</p>

                    <div className="tn-agt-counts">
                      <span>
                        Listings: <strong>{agent.saleCount}</strong>
                      </span>
                      <span>
                        Advisory: <strong>{agent.leaseCount}</strong>
                      </span>
                    </div>

                    <div className="tn-agt-card-actions">
                      <a
                        href={agent.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="tn-agt-wa-btn"
                      >
                        WhatsApp
                      </a>
                      <Link
                        to={`/contact?tour=private&advisor=${encodeURIComponent(
                          agent.name
                        )}`}
                        className="tn-agt-tour-link"
                      >
                        Book Tour →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="tn-agt-empty">
              <h3>No advisors match your filters</h3>
              <p>Reset search or specialization to view all desks.</p>
              <button
                type="button"
                className="tn-agt-reset-btn"
                onClick={() => {
                  setQuery("");
                  setDeskType("all");
                  setLanguageFilter("all");
                  setDirectoryMode("agents");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {AGENTS.length > 2 && (
            <div className="tn-agt-view-all-wrap">
              <button
                type="button"
                className="tn-agt-view-all-btn"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll ? "Show Less" : "View All"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}