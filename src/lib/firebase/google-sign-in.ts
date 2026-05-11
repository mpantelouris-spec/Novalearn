import { GoogleAuthProvider, signInWithPopup, type Auth, type UserCredential } from "firebase/auth";
import { formatRegistrationError } from "@/lib/firebase/auth-errors";

const provider = new GoogleAuthProvider();
provider.addScope("email");
provider.addScope("profile");
provider.setCustomParameters({ prompt: "select_account" });

export async function signInWithGooglePopup(auth: Auth): Promise<UserCredential> {
  return signInWithPopup(auth, provider);
}

/** @deprecated Use formatRegistrationError — kept for call sites that expect this name. */
export function formatGoogleSignInError(err: unknown): string {
  return formatRegistrationError(err);
}
