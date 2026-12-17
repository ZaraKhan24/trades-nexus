import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const AGENTS = [
  {
    id: "agt-1",
    initials: "SH",
    name: "Shahid",
    role: "Founder & Principal Marketing Advisor",
    focus: "Project Launches, Investor Relations & E-11/3 Advisory",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
  {
    id: "agt-2",
    initials: "TN",
    name: "Residential & Villa Desk",
    role: "Signature Homes & Private Viewings",
    focus: "Villas, Penthouses & Sector Residences in Islamabad",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
  {
    id: "agt-3",
    initials: "CM",
    name: "Commercial & Campaign Desk",
    role: "Commercial Suites & Digital Campaigns",
    focus: "Corporate Floors, Retail Spaces & Lead Campaigns",
    email: "Shahid@tradesnexus.net",
    phone: "+92 304 8641786",
  },
];

export default function Agents() {
  return (
    <div className="tn-public-page tn-agents-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">Trades Nexus Team</span>
          <h1>Advisors &amp; Marketing Specialists</h1>
          <p>
            Connect directly with our team at IK Tower, E-11/3, Islamabad for
            private viewings, listings, and campaign support.
          </p>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container">
          <div className="tn-agents-grid">
            {AGENTS.map((agent) => (
              <article key={agent.id} className="tn-agent-card">
                <div className="tn-agent-top">
                  <div className="tn-agent-avatar">{agent.initials}</div>
                  <div>
                    <h2>{agent.name}</h2>
                    <span className="tn-agent-role">{agent.role}</span>
                  </div>
                </div>

                <p className="tn-agent-focus">{agent.focus}</p>

                <div className="tn-agent-meta">
                  <a href={`mailto:${agent.email}`}>{agent.email}</a>
                  <a href="tel:+923048641786">{agent.phone}</a>
                </div>

                <div className="tn-agent-actions">
                  <Link to="/contact?tour=private">
                    <Button variant="primary" size="sm" fullWidth>
                      Book Private Tour
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}