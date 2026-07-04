import { Navigate, useNavigate } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { useState } from "react";
import Container from "../components/common/Container";
import StatusMessage from "../components/common/StatusMessage";
import useAuth from "../hooks/useAuth";

export default function VerifyEmail() {
  const { user, resendVerificationEmail, refreshUser, logout } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState({
    type: "",
    message: "",
    isWorking: false,
  });

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.emailVerified) {
    return <Navigate to="/dashboard" replace />;
  }

  async function checkVerification() {
    await runAction(async () => {
      const refreshedUser = await refreshUser();

      if (!refreshedUser?.emailVerified) {
        throw new Error(
          "Email is not verified yet. Open the link in your inbox first.",
        );
      }

      navigate("/dashboard", { replace: true });
    }, "Email verified. Opening your dashboard…");
  }

  async function resendEmail() {
    await runAction(
      resendVerificationEmail,
      "A fresh verification email has been sent.",
    );
  }

  async function runAction(action, successMessage) {
    setStatus({ type: "", message: "", isWorking: true });

    try {
      await action();
      setStatus({
        type: "success",
        message: successMessage,
        isWorking: false,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message,
        isWorking: false,
      });
    }
  }

  return (
    <section className="bg-cream-100 pb-24 pt-36 sm:pb-32 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-lg rounded-[2rem] border border-ink-950/10 bg-white p-7 text-center sm:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-acid-400">
            <MailCheck size={28} />
          </span>
          <p className="eyebrow mt-7 justify-center text-violet-500">
            Verify your email
          </p>
          <h1 className="display-text mt-5 text-5xl">Check your inbox.</h1>
          <p className="mt-4 leading-7 text-ink-600">
            Firebase sent a verification link to <strong>{user.email}</strong>.
            Open it, then return here to refresh your account.
          </p>
          <div className="mt-6">
            <StatusMessage type={status.type || "info"}>
              {status.message}
            </StatusMessage>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={checkVerification}
              disabled={status.isWorking}
              className="rounded-full bg-ink-950 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              I&apos;ve verified
            </button>
            <button
              type="button"
              onClick={resendEmail}
              disabled={status.isWorking}
              className="rounded-full border border-ink-950/15 px-5 py-3.5 text-sm font-extrabold hover:border-violet-500 hover:text-violet-500 disabled:opacity-50"
            >
              Send another email
            </button>
          </div>
          <button
            type="button"
            onClick={logout}
            className="mt-6 text-sm font-bold text-ink-600 hover:text-ink-950"
          >
            Sign out and use another account
          </button>
        </div>
      </Container>
    </section>
  );
}
