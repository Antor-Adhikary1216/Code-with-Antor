import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onIdTokenChanged,
  reload,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/firebase.config";
import { api } from "../utils/api";
import { AuthContext } from "./authContext";

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(isFirebaseConfigured);
  const [authRevision, setAuthRevision] = useState(0);
  const [verificationNotice, setVerificationNotice] = useState(null);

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

    const credential = await signInWithEmailAndPassword(auth, email, password);

    if (!credential.user.emailVerified) {
      await requestVerificationCode(credential.user);
    }

    return credential;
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
    await credential.user.getIdToken(true);
    await requestVerificationCode(credential.user);
    setAuthRevision((current) => current + 1);

    return credential;
  }

  async function resendVerificationCode() {
    requireFirebase();

    if (!auth.currentUser) {
      throw new Error("Sign in before requesting a verification code.");
    }

    await reload(auth.currentUser);

    if (auth.currentUser.emailVerified) {
      return;
    }

    const token = await auth.currentUser.getIdToken();
    const response = await api.sendVerificationCode(token);
    setVerificationNotice({ type: "success", message: response.message });
    return response;
  }

  async function confirmVerificationCode(code) {
    requireFirebase();

    if (!auth.currentUser) {
      throw new Error("Sign in before confirming a verification code.");
    }

    const token = await auth.currentUser.getIdToken();
    const response = await api.confirmVerificationCode(token, code);
    await reload(auth.currentUser);
    await auth.currentUser.getIdToken(true);
    setUser(auth.currentUser);
    setAuthRevision((current) => current + 1);
    setVerificationNotice(null);
    return response;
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

  const value = {
    user,
    authRevision,
    verificationNotice,
    isAuthLoading,
    isFirebaseConfigured,
    login,
    loginWithGoogle,
    register,
    resendVerificationCode,
    confirmVerificationCode,
    refreshUser,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;

  async function requestVerificationCode(firebaseUser) {
    const token = await firebaseUser.getIdToken();

    try {
      const response = await api.sendVerificationCode(token);
      setVerificationNotice({ type: "success", message: response.message });
    } catch (error) {
      setVerificationNotice({ type: "error", message: error.message });
    }
  }
}

function requireFirebase() {
  if (!auth) {
    throw new Error(
      "Firebase is not configured. Add the client environment variables first.",
    );
  }
}
