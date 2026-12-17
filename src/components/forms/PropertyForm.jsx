import { useState, useEffect } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const PROPERTY_TYPE_OPTIONS = [
  { value: "villa", label: "Luxury Villa" },
  { value: "apartment", label: "Apartment / Penthouse" },
  { value: "commercial", label: "Commercial Space" },
  { value: "plot", label: "Investment Plot" },
];

const PURPOSE_OPTIONS = [
  { value: "sale", label: "For Sale" },
  { value: "rent", label: "For Rent" },
  { value: "project", label: "New Project" },
];

const CURRENCY_OPTIONS = [
  { value: "PKR", label: "PKR" },
  { value: "USD", label: "USD" },
  { value: "SAR", label: "SAR" },
];

const AREA_UNIT_OPTIONS = [
  { value: "Marla", label: "Marla" },
  { value: "Kanal", label: "Kanal" },
  { value: "Sq. Ft.", label: "Sq. Ft." },
  { value: "Sq. Yd.", label: "Sq. Yd." },
];

function buildInitialState(initialValues = {}) {
  const featuresText = Array.isArray(initialValues.features)
    ? initialValues.features.join(", ")
    : initialValues.features || "";

  const imagesText = Array.isArray(initialValues.images)
    ? initialValues.images
        .map((img) => (typeof img === "string" ? img : img?.url))
        .filter(Boolean)
        .join(", ")
    : initialValues.images || "";

  return {
    title: initialValues.title || "",
    propertyType: initialValues.propertyType || "villa",
    purpose: initialValues.purpose || "sale",
    price: initialValues.price ?? "",
    currency: initialValues.currency || "PKR",
    location: initialValues.location || "",
    address: initialValues.address || "",
    area: initialValues.area ?? "",
    areaUnit: initialValues.areaUnit || "Marla",
    bedrooms: initialValues.bedrooms ?? "",
    bathrooms: initialValues.bathrooms ?? "",
    description: initialValues.description || "",
    featuresText,
    imagesText,
    featured: Boolean(initialValues.featured),
  };
}

export default function PropertyForm({
  initialValues = {},
  onSubmit,
  loading = false,
  serverError = "",
  submitLabel = "Publish Property",
}) {
  const [formData, setFormData] = useState(() => buildInitialState(initialValues));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(buildInitialState(initialValues));
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = "Property title is required.";
    if (!formData.location.trim()) nextErrors.location = "Location is required.";
    if (formData.price === "" || Number(formData.price) <= 0) {
      nextErrors.price = "Enter a valid price greater than 0.";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Property description is required.";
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

    const features = formData.featuresText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const images = formData.imagesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    onSubmit?.({
      title: formData.title.trim(),
      propertyType: formData.propertyType,
      purpose: formData.purpose,
      price: Number(formData.price),
      currency: formData.currency,
      location: formData.location.trim(),
      address: formData.address.trim(),
      area: formData.area !== "" ? Number(formData.area) : undefined,
      areaUnit: formData.areaUnit,
      bedrooms: formData.bedrooms !== "" ? Number(formData.bedrooms) : undefined,
      bathrooms: formData.bathrooms !== "" ? Number(formData.bathrooms) : undefined,
      description: formData.description.trim(),
      features,
      images,
      featured: formData.featured,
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
        label="Property Title"
        name="title"
        placeholder="e.g. Modern Signature Villa in E-11/3"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />

      <div className="tn-form-grid-2">
        <Select
          label="Property Type"
          name="propertyType"
          placeholder=""
          options={PROPERTY_TYPE_OPTIONS}
          value={formData.propertyType}
          onChange={handleChange}
          required
        />

        <Select
          label="Listing Purpose"
          name="purpose"
          placeholder=""
          options={PURPOSE_OPTIONS}
          value={formData.purpose}
          onChange={handleChange}
          required
        />
      </div>

      <div className="tn-form-grid-3">
        <Select
          label="Currency"
          name="currency"
          placeholder=""
          options={CURRENCY_OPTIONS}
          value={formData.currency}
          onChange={handleChange}
        />

        <Input
          label="Price"
          type="number"
          name="price"
          min="0"
          placeholder="45000000"
          value={formData.price}
          onChange={handleChange}
          error={errors.price}
          required
        />

        <div className="tn-form-grid-2">
          <Input
            label="Area"
            type="number"
            name="area"
            min="0"
            placeholder="20"
            value={formData.area}
            onChange={handleChange}
          />
          <Select
            label="Unit"
            name="areaUnit"
            placeholder=""
            options={AREA_UNIT_OPTIONS}
            value={formData.areaUnit}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="tn-form-grid-2">
        <Input
          label="City / Sector Location"
          name="location"
          placeholder="e.g. E-11/3, Islamabad"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
          required
        />

        <Input
          label="Street / Tower Address"
          name="address"
          placeholder="Optional exact street or building"
          value={formData.address}
          onChange={handleChange}
        />
      </div>

      <div className="tn-form-grid-2">
        <Input
          label="Bedrooms"
          type="number"
          name="bedrooms"
          min="0"
          placeholder="5"
          value={formData.bedrooms}
          onChange={handleChange}
        />

        <Input
          label="Bathrooms"
          type="number"
          name="bathrooms"
          min="0"
          placeholder="6"
          value={formData.bathrooms}
          onChange={handleChange}
        />
      </div>

      <Input
        label="Features & Amenities"
        name="featuresText"
        placeholder="Swimming Pool, Smart Home, Basement, Security (comma separated)"
        value={formData.featuresText}
        onChange={handleChange}
        helperText="Separate items with commas."
      />

      <Input
        label="Image URLs"
        name="imagesText"
        placeholder="/images/properties/villa-1.jpg, https://..."
        value={formData.imagesText}
        onChange={handleChange}
        helperText="Separate multiple image URLs or paths with commas."
      />

      <div className="tn-field">
        <label htmlFor="tn-prop-desc" className="tn-label">
          Description <span className="tn-required">*</span>
        </label>
        <textarea
          id="tn-prop-desc"
          name="description"
          rows={5}
          placeholder="Describe architecture, layout, surroundings, and investment highlights..."
          value={formData.description}
          onChange={handleChange}
          className="tn-textarea"
        />
        {errors.description && (
          <span className="tn-field-error" role="alert">
            {errors.description}
          </span>
        )}
      </div>

      <label className="tn-checkbox-label">
        <input
          type="checkbox"
          name="featured"
          checked={formData.featured}
          onChange={handleChange}
        />
        <span>Mark as Featured Listing</span>
      </label>

      <Button type="submit" variant="primary" size="lg" loading={loading}>
        {submitLabel}
      </Button>
    </form>
  );
}