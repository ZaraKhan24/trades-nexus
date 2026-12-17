import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

export default function About() {
  return (
    <div className="tn-public-page tn-about-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">About Trades Nexus</span>
          <h1>Refined Real Estate Marketing &amp; Advisory</h1>
          <p>
            Connecting buyers, investors, and developers with high-value
            properties from our office at IK Tower, E-11/3, Islamabad.
          </p>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container tn-about-grid">
          <div className="tn-about-card">
            <h2>Who We Are</h2>
            <p>
              Trades Nexus focuses on positioning residential estates,
              apartments, commercial spaces, and developments with clarity,
              presentation, and direct client advisory.
            </p>
            <p>
              Whether you are searching for a signature home or marketing a new
              development, our approach prioritizes transparency and responsive
              support.
            </p>
            <div className="tn-about-actions">
              <Link to="/properties">
                <Button variant="primary">View Properties</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline">Contact Office</Button>
              </Link>
            </div>
          </div>

          <div className="tn-about-highlights">
            <div className="tn-about-stat">
              <strong>Islamabad</strong>
              <span>Headquartered at IK Tower, E-11/3</span>
            </div>
            <div className="tn-about-stat">
              <strong>Curated Listings</strong>
              <span>Villas, penthouses, commercial &amp; plots</span>
            </div>
            <div className="tn-about-stat">
              <strong>Direct Connect</strong>
              <span>+92 304 8641786 · Shahid@tradesnexus.net</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}