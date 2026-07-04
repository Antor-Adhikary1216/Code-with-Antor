import { useState } from "react";
import useForm from "../../hooks/useForm";
import StatusMessage from "../common/StatusMessage";

const emptyLogin = { email: "", password: "" };

export default function LoginForm({ onSubmit, isConfigured }) {
  const { values: formValues, updateField } = useForm(emptyLogin);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit(formValues.email, formValues.password);
    } catch (loginError) {
      setError(getFriendlyLoginError(loginError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {!isConfigured && (
        <StatusMessage>
          Firebase is not configured yet. Add the values from{" "}
          <code>client/.env.example</code> to enable sign-in.
        </StatusMessage>
      )}
      <StatusMessage type="error">{error}</StatusMessage>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Email address</span>
        <input
          type="email"
          name="email"
          value={formValues.email}
          onChange={updateField}
          autoComplete="email"
          required
          className="form-input"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Password</span>
        <input
          type="password"
          name="password"
          value={formValues.password}
          onChange={updateField}
          autoComplete="current-password"
          minLength="6"
          required
          className="form-input"
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting || !isConfigured}
        className="w-full rounded-full bg-ink-950 px-5 py-4 text-sm font-extrabold text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function getFriendlyLoginError(error) {
  if (error.code === "auth/invalid-credential") {
    return "The email or password is incorrect.";
  }

  if (error.code === "auth/too-many-requests") {
    return "Too many attempts. Please wait a moment and try again.";
  }

  return error.message || "Could not sign in. Please try again.";
}
