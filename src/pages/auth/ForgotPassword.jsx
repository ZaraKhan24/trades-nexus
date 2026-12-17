import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your registered email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSentTo(trimmed);
      // Ready to connect with POST /api/auth/forgot-password
      console.log("Reset requested for:", trimmed);
    }, 350);
  };

  return (
    <div className="tn-auth-page">
      <div className="tn-auth-card">
        <div className="tn-auth-header">
          <Link to="/" className="tn-auth-brand">
            <span className="tn-brand-monogram">TN</span>
            <span className="tn-brand-name">TRADES NEXUS</span>
          </Link>
          <span className="tn-auth-kicker">Account Recovery</span>
          <h1>Forgot Password</h1>
          <p>
            Enter your email address and we&apos;ll send instructions to reset
            your password.
          </p>
        </div>

        {sentTo ? (
          <div className="tn-auth-recovery-box">
            <div className="tn-form-alert tn-form-alert--success" role="status">
              Password reset instructions have been prepared for{" "}
              <strong>{sentTo}</strong>. Please check your inbox and spam
              folder.
            </div>
            <div className="tn-auth-recovery-actions">
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => {
                  setSentTo("");
                  setEmail("");
                }}
              >
                Try Another Email
              </Button>
              <Link to="/login" className="tn-auth-back-link">
                ← Back to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form className="tn-form" onSubmit={handleSubmit} noValidate>
            <Input
              label="Email Address"
              type="email"
              name="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              error={error}
              autoComplete="email"
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={submitting}
            >
              Send Reset Link
            </Button>

            <p className="tn-form-footer-text">
              Remembered your password?{" "}
              <Link to="/login" className="tn-form-link">
                Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}