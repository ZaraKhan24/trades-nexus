import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";

const INQUIRY_TYPES = [
  { value: "private_tour", label: "Book Private Tour" },
  { value: "property_buying", label: "Buying / Investment Inquiry" },
  { value: "project_marketing", label: "Property & Project Marketing" },
  { value: "general", label: "General Question" },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const isPrivateTour = searchParams.get("tour") === "private";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: isPrivateTour ? "private_tour" : "property_buying",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData((prev) => ({ ...prev, name: "", email: "", phone: "", message: "" }));
  };

  return (
    <div className="tn-public-page tn-contact-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">Get In Touch</span>
          <h1>
            {isPrivateTour ? "Book a Private Tour" : "Contact Trades Nexus"}
          </h1>
          <p>
            Reach out for private property viewings, listings, or real estate
            marketing consultations.
          </p>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container tn-contact-grid">
          {/* Contact Details Card */}
          <div className="tn-contact-info-card">
            <h2>Office &amp; Direct Channels</h2>
            <ul className="tn-contact-details-list">
              <li>
                <span>Office Address</span>
                <strong>IK Tower, E-11/3, Islamabad, Pakistan</strong>
              </li>
              <li>
                <span>Email</span>
                <a href="mailto:Shahid@tradesnexus.net">
                  Shahid@tradesnexus.net
                </a>
              </li>
              <li>
                <span>Phone / WhatsApp</span>
                <a href="tel:+923048641786">+92 304 8641786</a>
              </li>
            </ul>

            <div className="tn-contact-quick-links">
              <a
                href="https://wa.me/923048641786"
                target="_blank"
                rel="noopener noreferrer"
                className="tn-quick-pill"
              >
                WhatsApp Us
              </a>
              <a href="tel:+923048641786" className="tn-quick-pill">
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=IK+Tower+E-11%2F3+Islamabad+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="tn-quick-pill"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="tn-contact-form-card">
            <h2>Send a Message</h2>

            {sent && (
              <div className="tn-form-alert tn-form-alert--success" role="status">
                Your message has been submitted. Our team will get back to you
                shortly.
              </div>
            )}

            <form className="tn-form" onSubmit={handleSubmit}>
              <div className="tn-form-grid-2">
                <Input
                  label="Full Name"
                  name="name"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="tn-form-grid-2">
                <Input
                  label="Phone / WhatsApp"
                  type="tel"
                  name="phone"
                  required
                  placeholder="+92 304 8641786"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <Select
                  label="Topic"
                  name="topic"
                  placeholder=""
                  options={INQUIRY_TYPES}
                  value={formData.topic}
                  onChange={handleChange}
                />
              </div>

              <div className="tn-field">
                <label htmlFor="tn-contact-msg" className="tn-label">
                  Message <span className="tn-required">*</span>
                </label>
                <textarea
                  id="tn-contact-msg"
                  name="message"
                  rows={4}
                  required
                  className="tn-textarea"
                  placeholder="Share preferred property location, tour timing, or marketing goals..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <Button type="submit" variant="primary" size="lg">
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}