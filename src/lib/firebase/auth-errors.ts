/** Maps Firebase Auth / Firestore client errors to short, actionable copy (sign-up and sign-in flows). */
export function formatRegistrationError(err: unknown): string {
  const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
  const message = err instanceof Error ? err.message : "";

  if (code === "auth/popup-closed-by-user") return "Sign-in was cancelled.";
  if (code === "auth/popup-blocked") {
    return "The pop-up was blocked. Allow pop-ups for this site and try again.";
  }
  if (code === "auth/cancelled-popup-request") return "Another sign-in window is already open.";
  if (code === "auth/account-exists-with-different-credential") {
    return "This email is already registered with a password. Use email login, or enable account linking in Firebase.";
  }

  if (code === "auth/email-already-in-use") {
    return "That email is already registered—try logging in.";
  }
  if (code === "auth/weak-password") {
    return "Password is too weak. Use at least 8 characters.";
  }
  if (code === "auth/invalid-email") {
    return "That email address does not look valid.";
  }
  if (code === "auth/operation-not-allowed") {
    return "Email/password sign-in is disabled in Firebase. In the Firebase Console, open Authentication → Sign-in method and enable Email/Password.";
  }
  if (code === "auth/network-request-failed") {
    return "Network error—check your connection and try again.";
  }
  if (code === "permission-denied") {
    return "Saving your profile was blocked by Firestore security rules. In the Firebase Console, open Firestore → Rules and publish the rules from this project’s firestore.rules file (users/{uid} create for signed-in user).";
  }
  if (code === "failed-precondition") {
    return "Firestore is not ready for this project. Open the Firebase Console and create a Firestore database (Native mode) if you have not already.";
  }
  if (code === "unavailable") {
    return "The Firestore service is temporarily unavailable. Try again in a moment.";
  }

  const offlineLike =
    message.toLowerCase().includes("offline") || message.toLowerCase().includes("failed to get document");
  if (offlineLike) {
    return "Network or Firebase is unreachable. Check your connection and try again. For local-only trials, remove or blank NEXT_PUBLIC_FIREBASE_* in .env.local to use demo registration.";
  }

  return message || "Something went wrong. Please try again.";
}
