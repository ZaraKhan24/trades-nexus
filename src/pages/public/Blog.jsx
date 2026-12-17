import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const ARTICLES = [
  {
    id: "art-1",
    category: "Islamabad Market",
    date: "December 2026",
    readTime: "4 min read",
    title: "Evaluating Villas & Penthouses Across Prime Islamabad Sectors",
    excerpt:
      "Key factors buyers and investors weigh when comparing sector access, build quality, privacy, and long-term appreciation.",
    body: "When evaluating villas or penthouses in Islamabad, buyers increasingly look beyond square footage to check street privacy, parking capacity, maintenance standards, and proximity to commercial hubs such as E-11 and central sectors.",
  },
  {
    id: "art-2",
    category: "Project Marketing",
    date: "November 2026",
    readTime: "5 min read",
    title: "How Structured Launch Campaigns Build Early Buyer Trust",
    excerpt:
      "Why clear positioning, transparent property details, and responsive inquiry handling outperform generic listing blasts.",
    body: "A strong real estate launch aligns visual storytelling with verified specifications and direct follow-up. Prospects respond best when key details—location, layout, and viewing options—are clear from the first touchpoint.",
  },
  {
    id: "art-3",
    category: "Commercial Spaces",
    date: "October 2026",
    readTime: "4 min read",
    title: "What Businesses Look For in Modern Commercial Suites",
    excerpt:
      "Accessibility, client parking, power backup, and layout flexibility remain top priorities for offices and retail spaces.",
    body: "Commercial tenants and investors focus on practical day-to-day usability: easy client access, lift and parking convenience, natural light, and adaptable floor plans that support growing teams.",
  },
];

const CATEGORIES = ["All", "Islamabad Market", "Project Marketing", "Commercial Spaces"];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState(null);

  const visibleArticles =
    selectedCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((item) => item.category === selectedCategory);

  return (
    <div className="tn-public-page tn-blog-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">Market Insights</span>
          <h1>Trades Nexus Journal</h1>
          <p>
            Notes on real estate marketing, buyer considerations, and property
            trends in Islamabad and beyond.
          </p>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container">
          <div className="tn-blog-filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tn-blog-filter-btn ${
                  selectedCategory === cat ? "is-active" : ""
                }`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveArticle(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {activeArticle && (
            <article className="tn-article-reader">
              <div className="tn-article-reader-top">
                <span className="tn-service-tag">
                  {activeArticle.category} · {activeArticle.date}
                </span>
                <button
                  type="button"
                  className="tn-filters-reset"
                  onClick={() => setActiveArticle(null)}
                >
                  Close Article ✕
                </button>
              </div>
              <h2>{activeArticle.title}</h2>
              <p>{activeArticle.body}</p>
              <div className="tn-about-actions">
                <Link to="/properties">
                  <Button variant="primary" size="sm">
                    Explore Properties
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="sm">
                    Speak With Us
                  </Button>
                </Link>
              </div>
            </article>
          )}

          <div className="tn-blog-grid">
            {visibleArticles.map((article) => (
              <article key={article.id} className="tn-blog-card">
                <div className="tn-blog-meta">
                  <span>{article.category}</span>
                  <span>
                    {article.date} · {article.readTime}
                  </span>
                </div>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <div className="tn-blog-footer">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveArticle(article)}
                  >
                    Read Insight
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}