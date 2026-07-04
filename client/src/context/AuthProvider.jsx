import { useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onIdTokenChanged,
  reload,
  sendEmailVerification,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/firebase.config";
import { AuthContext } from "./authContext";

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(isFirebaseConfigured);
  const [authRevision, setAuthRevision] = useState(0);

  useEffect(() => {
    if (!auth) {
      setIsAuthLoading(false);
      return undefined;
    }

    // ID-token changes include sign-in, sign-out, and refreshed verification claims.
    return onIdTokenChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });
  }, []);

  async function login(email, password) {
    if (!auth) {
      throw new Error(
        "Firebase is not configured. Add the client environment variables first.",
      );
    }

    return signInWithEmailAndPassword(auth, email, password);
  }

  async function loginWithGoogle() {
    requireFirebase();
    return signInWithPopup(auth, googleProvider);
  }

  async function register(displayName, email, password) {
    requireFirebase();
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await updateProfile(credential.user, { displayName });
    await sendEmailVerification(credential.user);
    await credential.user.getIdToken(true);
    setAuthRevision((current) => current + 1);

    return credential;
  }

  async function resendVerificationEmail() {
    requireFirebase();

    if (!auth.currentUser) {
      throw new Error("Sign in before requesting a verification email.");
    }

    await reload(auth.currentUser);

    if (auth.currentUser.emailVerified) {
      return;
    }

    await sendEmailVerification(auth.currentUser);
  }

  async function refreshUser() {
    requireFirebase();

    if (!auth.currentUser) {
      return null;
    }

    await reload(auth.currentUser);
    await auth.currentUser.getIdToken(true);
    setUser(auth.currentUser);
    setAuthRevision((current) => current + 1);
    return auth.currentUser;
  }

  async function logout() {
    if (auth) {
      await signOut(auth);
    }
  }

  const value = useMemo(
    () => ({
      user,
      authRevision,
      isAuthLoading,
      isFirebaseConfigured,
      login,
      loginWithGoogle,
      register,
      resendVerificationEmail,
      refreshUser,
      logout,
    }),
    [user, isAuthLoading, authRevision],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function requireFirebase() {
  if (!auth) {
    throw new Error(
      "Firebase is not configured. Add the client environment variables first.",
    );
  }
}
