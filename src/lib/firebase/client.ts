import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getFirebasePublicConfig, isFirebaseConfigured } from "./config";

let app: FirebaseApp | undefined;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (getApps().length === 0) {
    app = initializeApp(getFirebasePublicConfig());
  }
  return getApps()[0] ?? app ?? null;
}

export function getFirebaseAuth(): Auth | null {
  const a = getFirebaseApp();
  return a ? getAuth(a) : null;
}

export function getFirebaseFirestore(): Firestore | null {
  const a = getFirebaseApp();
  return a ? getFirestore(a) : null;
}

/** Call once from the client after the app shell mounts. No-ops on server or if Analytics is unsupported. */
export async function initFirebaseAnalytics(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const cfg = getFirebasePublicConfig();
    if (!cfg.measurementId) return;
    const app = getFirebaseApp();
    if (!app) return;
    const { getAnalytics, isSupported } = await import("firebase/analytics");
    if (!(await isSupported())) return;
    getAnalytics(app);
  } catch {
    /* e.g. blocked script, adblock, or unsupported environment */
  }
}
