import { useState } from "react";
import StatusMessage from "../common/StatusMessage";

export default function GoogleSignInButton({
  onSignIn,
  isConfigured,
  onSuccess,
}) {
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleGoogleSignIn() {
    setError("");
    setIsSubmitting(true);

    try {
      await onSignIn();
      onSuccess();
    } catch (signInError) {
      if (signInError.code !== "auth/popup-closed-by-user") {
        setError(
          signInError.message || "Google sign-in failed. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <StatusMessage type="error">{error}</StatusMessage>
      <button
        type="button"
        disabled={!isConfigured || isSubmitting}
        onClick={handleGoogleSignIn}
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-full border border-ink-950/15 px-5 py-3.5 text-sm font-extrabold hover:border-violet-500 hover:text-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <GoogleMark />
        {isSubmitting ? "Connecting…" : "Continue with Google"}
      </button>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.5-.2-2.2H12v4.2h5.4a4.6 4.6 0 0 1-2 3v2.7h3.4c2-1.8 2.8-4.5 2.8-7.7Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-.9 6.8-2.4l-3.4-2.7c-.9.6-2.1 1-3.4 1a6 6 0 0 1-5.6-4.1H3v2.8A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.4 13.8a6 6 0 0 1 0-3.6V7.4H3a10 10 0 0 0 0 9.2l3.4-2.8Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 3 7.4l3.4 2.8A6 6 0 0 1 12 6.1Z"
      />
    </svg>
  );
}
