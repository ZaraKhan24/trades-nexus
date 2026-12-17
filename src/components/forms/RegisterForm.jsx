import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const ROLE_OPTIONS = [
  { value: "buyer", label: "Buyer / Investor" },
  { value: "seller", label: "Seller / Property Owner / Agent" },
];

export default function RegisterForm({
  onSubmit,
  loading = false,
  serverError = "",
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "buyer",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone / WhatsApp number is required.";
    }

    if (!formData.password) {
      nextErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit?.({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      role: formData.role,
      password: formData.password,
    });
  };

  return (
    <form className="tn-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="tn-form-alert tn-form-alert--error" role="alert">
          {serverError}
        </div>
      )}

      <Input
        label="Full Name"
        name="name"
        placeholder="Your full name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
      />

      <div className="tn-form-grid-2">
        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="name@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        <Input
          label="Phone / WhatsApp"
          type="tel"
          name="phone"
          placeholder="+92 304 8641786"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
      </div>

      <Select
        label="Account Type"
        name="role"
        placeholder=""
        options={ROLE_OPTIONS}
        value={formData.role}
        onChange={handleChange}
        required
      />

      <div className="tn-form-grid-2">
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Minimum 6 characters"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          required
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={loading}
      >
        Create Account
      </Button>

      <p className="tn-form-footer-text">
        Already have an account?{" "}
        <Link to="/login" className="tn-form-link">
          Sign In
        </Link>
      </p>
    </form>
  );
}