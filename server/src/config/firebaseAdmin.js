import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const firebaseCredentials = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
};

const hasServiceAccount = Object.values(firebaseCredentials).every(Boolean);
const hasApplicationDefaultCredentials = Boolean(
  process.env.GOOGLE_APPLICATION_CREDENTIALS,
);
export const isFirebaseAdminConfigured = Boolean(firebaseCredentials.projectId);
export const hasFirebaseAdminCredentials =
  hasServiceAccount || hasApplicationDefaultCredentials;

let firebaseAdminAuth = null;

if (isFirebaseAdminConfigured) {
  const firebaseOptions = {
    projectId: firebaseCredentials.projectId,
    ...(hasServiceAccount
      ? { credential: cert(firebaseCredentials) }
      : hasApplicationDefaultCredentials
        ? { credential: applicationDefault() }
        : {}),
  };

  const firebaseApp = getApps()[0] || initializeApp(firebaseOptions);

  firebaseAdminAuth = getAuth(firebaseApp);
}

export { firebaseAdminAuth };
