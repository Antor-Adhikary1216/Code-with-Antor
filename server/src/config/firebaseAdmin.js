import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const firebaseCredentials = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
};

export const isFirebaseAdminConfigured =
  Object.values(firebaseCredentials).every(Boolean);

let firebaseAdminAuth = null;

if (isFirebaseAdminConfigured) {
  const firebaseApp =
    getApps()[0] ||
    initializeApp({
      credential: cert(firebaseCredentials),
    });

  firebaseAdminAuth = getAuth(firebaseApp);
}

export { firebaseAdminAuth };
