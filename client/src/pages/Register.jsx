import { Navigate, Link, useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import GoogleSignInButton from "../components/auth/GoogleSignInButton";
import RegisterForm from "../components/auth/RegisterForm";
import useAuth from "../hooks/useAuth";

export default function Register() {
  const {
    user,
    register,
    loginWithGoogle,
    isFirebaseConfigured,
  } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return (
      <Navigate
        to={user.emailVerified ? "/dashboard" : "/verify-email"}
        replace
      />
    );
  }

  async function handleRegistration(displayName, email, password) {
    await register(displayName, email, password);
    navigate("/verify-email", { replace: true });
  }

  return (
    <section className="bg-cream-100 pb-24 pt-36 sm:pb-32 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-md rounded-[2rem] border border-ink-950/10 bg-white p-7 sm:p-10">
          <p className="eyebrow text-violet-500">Create account</p>
          <h1 className="display-text mt-6 text-5xl">Join the private area.</h1>
          <p className="mt-3 leading-7 text-ink-600">
            Register with email or use Google. Email accounts must verify their
            address with a six-digit code before opening protected pages.
          </p>
          <div className="mt-7">
            <RegisterForm
              onSubmit={handleRegistration}
              isConfigured={isFirebaseConfigured}
            />
            <div className="my-6 flex items-center gap-3 text-xs text-ink-600">
              <span className="h-px flex-1 bg-ink-950/10" />
              or
              <span className="h-px flex-1 bg-ink-950/10" />
            </div>
            <GoogleSignInButton
              onSignIn={loginWithGoogle}
              isConfigured={isFirebaseConfigured}
              onSuccess={() => navigate("/dashboard", { replace: true })}
            />
            <p className="mt-7 text-center text-sm text-ink-600">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-extrabold text-violet-500 hover:text-ink-950"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
