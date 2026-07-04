import { Navigate, Link, useLocation, useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import GoogleSignInButton from "../components/auth/GoogleSignInButton";
import LoginForm from "../components/auth/LoginForm";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const { user, login, loginWithGoogle, isFirebaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/dashboard";

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleLogin(email, password) {
    const credential = await login(email, password);
    navigate(
      credential.user.emailVerified ? destination : "/verify-email",
      { replace: true },
    );
  }

  return (
    <section className="bg-cream-100 pb-24 pt-36 sm:pb-32 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-md rounded-[2rem] border border-ink-950/10 bg-white p-7 sm:p-10">
          <p className="eyebrow text-violet-500">Private area</p>
          <h1 className="display-text mt-6 text-5xl">Welcome back.</h1>
          <p className="mt-3 leading-7 text-ink-600">
            Sign in with your Firebase account to open the protected dashboard.
          </p>
          <div className="mt-7">
            <LoginForm
              onSubmit={handleLogin}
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
              onSuccess={() => navigate(destination, { replace: true })}
            />
            <p className="mt-7 text-center text-sm text-ink-600">
              New here?{" "}
              <Link
                to="/register"
                className="font-extrabold text-violet-500 hover:text-ink-950"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
