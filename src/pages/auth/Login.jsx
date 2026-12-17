import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginForm from "../../components/forms/LoginForm";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (formValues) => {
    setLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setLoading(false);
      // Ready to connect with POST /api/auth/login
      console.log("Login payload:", formValues);

      const emailLower = (formValues.email || "").toLowerCase();
      if (emailLower.includes("admin")) {
        navigate("/admin/dashboard");
      } else if (emailLower.includes("seller") || emailLower.includes("shahid")) {
        navigate("/seller/dashboard");
      } else {
        navigate("/buyer/dashboard");
      }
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
          <span className="tn-auth-kicker">Account Access</span>
          <h1>Sign In</h1>
          <p>
            Access your Trades Nexus portal for saved listings, inquiries, or
            property management.
          </p>
        </div>

        <LoginForm
          onSubmit={handleLogin}
          loading={loading}
          serverError={errorMsg}
        />

        <div className="tn-auth-footer-note">
          <span>Trades Nexus · IK Tower, E-11/3, Islamabad</span>
        </div>
      </div>
    </div>
  );
}