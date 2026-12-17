import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RegisterForm from "../../components/forms/RegisterForm";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = (formValues) => {
    setLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setLoading(false);
      // Ready to connect with POST /api/auth/register
      console.log("Register payload:", formValues);

      if (formValues.role === "seller") {
        navigate("/seller/dashboard");
      } else {
        navigate("/buyer/dashboard");
      }
    }, 350);
  };

  return (
    <div className="tn-auth-page">
      <div className="tn-auth-card tn-auth-card--wide">
        <div className="tn-auth-header">
          <Link to="/" className="tn-auth-brand">
            <span className="tn-brand-monogram">TN</span>
            <span className="tn-brand-name">TRADES NEXUS</span>
          </Link>
          <span className="tn-auth-kicker">Create Account</span>
          <h1>Join Trades Nexus</h1>
          <p>
            Register as a buyer to shortlist properties and book viewings, or as
            a seller/agent to list properties.
          </p>
        </div>

        <RegisterForm
          onSubmit={handleRegister}
          loading={loading}
          serverError={errorMsg}
        />
      </div>
    </div>
  );
}