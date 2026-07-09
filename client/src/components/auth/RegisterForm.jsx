import { useState } from "react";
import useForm from "../../hooks/useForm";
import StatusMessage from "../common/StatusMessage";

const emptyRegistration = {
  displayName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm({ onSubmit, isConfigured }) {
  const { values, updateField } = useForm(emptyRegistration);
  const [status, setStatus] = useState({ error: "", isSubmitting: false });

  async function handleSubmit(event) {
    event.preventDefault();

    if (values.password !== values.confirmPassword) {
      setStatus({ error: "Passwords do not match.", isSubmitting: false });
      return;
    }

    setStatus({ error: "", isSubmitting: true });

    try {
      await onSubmit(values.displayName, values.email, values.password);
    } catch (registrationError) {
      setStatus({
        error: getRegistrationError(registrationError),
        isSubmitting: false,
      });
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {!isConfigured && (
        <StatusMessage>
          Firebase credentials are required before registration can work.
        </StatusMessage>
      )}
      <StatusMessage type="error">{status.error}</StatusMessage>
      <FormField
        label="Your name"
        name="displayName"
        value={values.displayName}
        onChange={updateField}
      />
      <FormField
        label="Email address"
        name="email"
        type="email"
        value={values.email}
        onChange={updateField}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        value={values.password}
        onChange={updateField}
      />
      <FormField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        value={values.confirmPassword}
        onChange={updateField}
      />
      <button
        type="submit"
        disabled={!isConfigured || status.isSubmitting}
        className="w-full rounded-full bg-ink-950 px-5 py-4 text-sm font-extrabold text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status.isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}

function FormField({ label, name, type = "text", value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold">{label}</span>
      <input
        className="form-input"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        minLength={type === "password" ? 6 : undefined}
        autoComplete={getAutoComplete(name)}
        required
      />
    </label>
  );
}

function getAutoComplete(name) {
  const values = {
    displayName: "name",
    email: "email",
    password: "new-password",
    confirmPassword: "new-password",
  };

  return values[name];
}

function getRegistrationError(error) {
  const messages = {
    "auth/email-already-in-use": "An account already uses this email address.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Use a stronger password with at least 6 characters.",
  };

  return messages[error.code] || error.message || "Could not create the account.";
}
