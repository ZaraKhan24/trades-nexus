import { useState, useEffect } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

export default function ProfileForm({
  initialValues = {},
  onSubmit,
  loading = false,
  serverError = "",
  successMessage = "",
}) {
  const [formData, setFormData] = useState({
    name: initialValues.name || "",
    email: initialValues.email || "",
    phone: initialValues.phone || "",
    city: initialValues.city || "",
    bio: initialValues.bio || "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({
      name: initialValues.name || "",
      email: initialValues.email || "",
      phone: initialValues.phone || "",
      city: initialValues.city || "",
      bio: initialValues.bio || "",
    });
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Full name is required.";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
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
      city: formData.city.trim(),
      bio: formData.bio.trim(),
    });
  };

  return (
    <form className="tn-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="tn-form-alert tn-form-alert--error" role="alert">
          {serverError}
        </div>
      )}

      {successMessage && (
        <div className="tn-form-alert tn-form-alert--success" role="status">
          {successMessage}
        </div>
      )}

      <div className="tn-form-grid-2">
        <Input
          label="Full Name"
          name="name"
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />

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
      </div>

      <div className="tn-form-grid-2">
        <Input
          label="Phone / WhatsApp"
          type="tel"
          name="phone"
          placeholder="+92 304 8641786"
          value={formData.phone}
          onChange={handleChange}
        />

        <Input
          label="City"
          name="city"
          placeholder="Islamabad"
          value={formData.city}
          onChange={handleChange}
        />
      </div>

      <div className="tn-field">
        <label htmlFor="tn-profile-bio" className="tn-label">
          Bio / Preferences
        </label>
        <textarea
          id="tn-profile-bio"
          name="bio"
          rows={3}
          placeholder="Tell us about your property preferences or agency focus..."
          value={formData.bio}
          onChange={handleChange}
          className="tn-textarea"
        />
      </div>

      <Button type="submit" variant="primary" size="md" loading={loading}>
        Save Profile
      </Button>
    </form>
  );
}