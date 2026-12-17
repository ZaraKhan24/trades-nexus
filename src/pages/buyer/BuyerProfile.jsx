import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import ProfileForm from "../../components/forms/ProfileForm";
import ChangePasswordForm from "../../components/forms/ChangePasswordForm";

export default function BuyerProfile({
  user = {
    name: "Valued Buyer",
    email: "buyer@example.com",
    phone: "+92 304 8641786",
    city: "Islamabad",
    bio: "Looking for modern villas and apartments in Islamabad.",
  },
}) {
  const [profileValues, setProfileValues] = useState(user);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState("");

  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const handleProfileSubmit = (data) => {
    setProfileSaving(true);
    setProfileSuccess("");
    setTimeout(() => {
      setProfileValues((prev) => ({ ...prev, ...data }));
      setProfileSaving(false);
      setProfileSuccess("Profile details updated.");
    }, 350);
  };

  const handlePasswordSubmit = () => {
    setPasswordSaving(true);
    setPasswordSuccess("");
    setTimeout(() => {
      setPasswordSaving(false);
      setPasswordSuccess("Password updated successfully.");
    }, 350);
  };

  return (
    <div className="tn-buyer-page">
      <DashboardHeader
        breadcrumb="Buyer Portal"
        title="Account & Profile Settings"
        subtitle="Update your contact preferences and account security."
      />

      <div className="tn-buyer-profile-grid">
        <div className="tn-buyer-panel">
          <h2>Profile Information</h2>
          <ProfileForm
            initialValues={profileValues}
            onSubmit={handleProfileSubmit}
            loading={profileSaving}
            successMessage={profileSuccess}
          />
        </div>

        <div className="tn-buyer-panel">
          <h2>Change Password</h2>
          <ChangePasswordForm
            onSubmit={handlePasswordSubmit}
            loading={passwordSaving}
            successMessage={passwordSuccess}
          />
        </div>
      </div>
    </div>
  );
}