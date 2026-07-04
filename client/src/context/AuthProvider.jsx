import { useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/firebase.config";
import { AuthContext } from "./authContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!auth) {
      setIsAuthLoading(false);
      return undefined;
    }

    // Firebase restores the previous session and reports future sign-in changes.
    return onAuthStateChanged(auth, (currentUser) => {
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

  async function logout() {
    if (auth) {
      await signOut(auth);
    }
  }

  const value = useMemo(
    () => ({
      user,
      isAuthLoading,
      isFirebaseConfigured,
      login,
      logout,
    }),
    [user, isAuthLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
