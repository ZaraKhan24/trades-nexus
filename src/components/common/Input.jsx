import { useId } from "react";

export default function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  onBlur,
  placeholder = "",
  error = "",
  helperText = "",
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = props.id || name || generatedId;

  return (
    <div
      className={`tn-field ${error ? "has-error" : ""} ${
        disabled ? "is-disabled" : ""
      } ${className}`.trim()}
    >
      {label && (
        <label htmlFor={inputId} className="tn-label">
          {label}
          {required && <span className="tn-required">*</span>}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        className="tn-input"
        {...props}
      />

      {error ? (
        <span className="tn-field-error" role="alert">
          {error}
        </span>
      ) : (
        helperText && <span className="tn-field-helper">{helperText}</span>
      )}
    </div>
  );
}