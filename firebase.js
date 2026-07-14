// Firebase initialization.
//
// All config values come from environment variables so the real keys never
// get committed to the repo. Copy .env.example to .env, fill in the values
// from your Firebase project settings (Project settings → General → Your
// apps → SDK setup and configuration), and set the same variables in your
// Vercel project (Settings → Environment Variables) before deploying.
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasConfig = !!firebaseConfig.projectId;

const app = hasConfig
  ? (getApps()[0] ?? initializeApp(firebaseConfig))
  : null;

// `db` is null when Firebase env vars haven't been set yet (e.g. during a
// first local run before you've created a Firebase project). Every call
// site in LeadershipPortal.jsx already checks for this and falls back
// gracefully instead of crashing.
export const db = app ? getFirestore(app) : null;
