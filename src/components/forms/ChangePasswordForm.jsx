import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

export default function ChangePasswordForm({
  onSubmit,
  loading = false,
  serverError = "",
  successMessage = "",
}) {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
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
    if (!formData.currentPassword) {
      nextErrors.currentPassword = "Current password is required.";
    }
    if (!formData.newPassword) {
      nextErrors.newPassword = "New password is required.";
    } else if (formData.newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters.";
    } else if (formData.newPassword === formData.currentPassword) {
      nextErrors.newPassword = "New password must be different from current password.";
    }
    if (formData.confirmPassword !== formData.newPassword) {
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
      currentPassword: formData.currentPassword,
      newPassword: formData.newPassword,
    });

    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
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

      <Input
        label="Current Password"
        type="password"
        name="currentPassword"
        placeholder="Enter current password"
        value={formData.currentPassword}
        onChange={handleChange}
        error={errors.currentPassword}
        required
        autoComplete="current-password"
      />

      <Input
        label="New Password"
        type="password"
        name="newPassword"
        placeholder="Minimum 6 characters"
        value={formData.newPassword}
        onChange={handleChange}
        error={errors.newPassword}
        required
        autoComplete="new-password"
      />

      <Input
        label="Confirm New Password"
        type="password"
        name="confirmPassword"
        placeholder="Re-enter new password"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        required
        autoComplete="new-password"
      />

      <Button type="submit" variant="primary" size="md" loading={loading}>
        Update Password
      </Button>
    </form>
  );
}