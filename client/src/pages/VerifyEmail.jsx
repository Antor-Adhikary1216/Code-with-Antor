import { useState } from "react";
import { MailCheck } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import VerificationCodeForm from "../components/auth/VerificationCodeForm";
import Container from "../components/common/Container";
import StatusMessage from "../components/common/StatusMessage";
import useAuth from "../hooks/useAuth";

export default function VerifyEmail() {
  const {
    user,
    verificationNotice,
    confirmVerificationCode,
    resendVerificationCode,
    logout,
  } = useAuth();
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

  async function confirmCode(code) {
    setStatus({ type: "", message: "", isWorking: true });

    try {
      const response = await confirmVerificationCode(code);
      setStatus({
        type: "success",
        message: response.message,
        isWorking: false,
      });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message,
        isWorking: false,
      });
    }
  }

  async function resendCode() {
    setStatus({ type: "", message: "", isWorking: true });

    try {
      const response = await resendVerificationCode();
      setStatus({
        type: "success",
        message: response.message,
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

  const message = status.message || verificationNotice?.message;
  const messageType = status.message
    ? status.type
    : verificationNotice?.type || "info";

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
          <h1 className="display-text mt-5 text-5xl">Enter your code.</h1>
          <p className="mt-4 leading-7 text-ink-600">
            We sent a six-digit verification code to{" "}
            <strong>{user.email}</strong>.
          </p>
          <div className="mt-6">
            <StatusMessage type={messageType}>{message}</StatusMessage>
          </div>
          <div className="mt-7">
            <VerificationCodeForm
              onConfirm={confirmCode}
              isWorking={status.isWorking}
            />
          </div>
          <button
            type="button"
            onClick={resendCode}
            disabled={status.isWorking}
            className="mt-5 text-sm font-extrabold text-violet-500 hover:text-ink-950 disabled:opacity-50"
          >
            Send another code
          </button>
          <button
            type="button"
            onClick={logout}
            className="mt-5 block w-full text-sm font-bold text-ink-600 hover:text-ink-950"
          >
            Sign out and use another account
          </button>
        </div>
      </Container>
    </section>
  );
}
