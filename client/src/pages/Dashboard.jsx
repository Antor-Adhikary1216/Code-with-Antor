import { useEffect, useState } from "react";
import Container from "../components/common/Container";
import StatusMessage from "../components/common/StatusMessage";
import useAuth from "../hooks/useAuth";
import { api } from "../utils/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [profileStatus, setProfileStatus] = useState({
    profile: null,
    error: "",
  });

  useEffect(() => {
    let isCurrent = true;

    async function loadProfile() {
      try {
        const token = await user.getIdToken();
        const response = await api.getSession(token);
        if (isCurrent) {
          setProfileStatus({ profile: response.user, error: "" });
        }
      } catch (error) {
        if (isCurrent) {
          setProfileStatus({ profile: null, error: error.message });
        }
      }
    }

    loadProfile();
    return () => {
      isCurrent = false;
    };
  }, [user]);

  return (
    <section className="bg-cream-100 pb-24 pt-36 sm:pb-32 sm:pt-44">
      <Container>
        <div className="rounded-[2rem] border border-ink-950/10 bg-white p-7 sm:p-12">
          <p className="eyebrow text-violet-500">Protected dashboard</p>
          <h1 className="display-text mt-6 text-5xl sm:text-7xl">
            Hello, {user.displayName || user.email}
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-ink-600">
            This page is wrapped by PrivateRoute. Firebase confirms the browser
            session, then the backend verifies the same ID token before
            returning the stored user profile.
          </p>
          <div className="mt-8">
            <StatusMessage type={profileStatus.error ? "error" : "success"}>
              {profileStatus.error ||
                (profileStatus.profile &&
                  "Frontend and backend authentication are connected.")}
            </StatusMessage>
          </div>
        </div>
      </Container>
    </section>
  );
}
