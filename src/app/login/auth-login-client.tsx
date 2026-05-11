"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { GlassCard } from "@/components/ui/glass-card";
import { useAuth } from "@/contexts/auth-context";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { notifyDemoSessionChanged } from "@/lib/demo-session";
import { formatRegistrationError } from "@/lib/firebase/auth-errors";
import { signInWithGooglePopup } from "@/lib/firebase/google-sign-in";
import {
  dashboardPathForRole,
  fetchUserProfile,
  studentDashboardHref,
  writeUserProfile,
  type UserRole,
} from "@/lib/firebase/user-profile";

export function AuthLoginClient() {
  const router = useRouter();
  const { firebaseEnabled } = useAuth();
  const [email, setEmail] = useState("teacher@school.demo");
  const [password, setPassword] = useState("");
  const [roleFallback, setRoleFallback] = useState<UserRole>("student");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      if (firebaseEnabled) {
        const auth = getFirebaseAuth();
        if (!auth) throw new Error("Firebase Auth is not available.");
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const profile = await fetchUserProfile(cred.user.uid);
        const role = profile?.role ?? roleFallback;
        router.push(role === "student" ? studentDashboardHref(profile?.yearGroup) : dashboardPathForRole(role));
      } else {
        localStorage.setItem(
          "novalearn_session",
          JSON.stringify({ email, role: roleFallback, at: new Date().toISOString() }),
        );
        notifyDemoSessionChanged();
        router.push(roleFallback === "student" ? studentDashboardHref(undefined) : dashboardPathForRole(roleFallback));
      }
    } catch (err: unknown) {
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
        setError("Incorrect email or password. If you have not created an account yet, use Register.");
      } else if (code === "auth/invalid-email") {
        setError("That email address does not look valid.");
      } else {
        setError(formatRegistrationError(err));
      }
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    setPending(true);
    try {
      if (!firebaseEnabled) {
        setError("Google sign-in needs Firebase. Configure NEXT_PUBLIC_FIREBASE_* or use demo sign-in below.");
        return;
      }
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Firebase Auth is not available.");
      const cred = await signInWithGooglePopup(auth);
      const user = cred.user;
      let profile = await fetchUserProfile(user.uid);
      if (!profile) {
        const displayName = user.displayName || user.email?.split("@")[0] || "Learner";
        await writeUserProfile(user, {
          displayName,
          role: roleFallback,
          school: "",
        });
        profile = await fetchUserProfile(user.uid);
      }
      const role = profile?.role ?? roleFallback;
      router.push(role === "student" ? studentDashboardHref(profile?.yearGroup) : dashboardPathForRole(role));
    } catch (err: unknown) {
      setError(formatRegistrationError(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Login</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        {firebaseEnabled
          ? "Sign in with your school or home Firebase account. Your role is loaded from your profile in Firestore."
          : "Demo mode: Firebase env vars are not set, so sign-in stores a lightweight session in this browser only. Add NEXT_PUBLIC_FIREBASE_* keys to use real accounts."}
      </p>
      <GlassCard className="mt-8 p-6 space-y-6">
        {firebaseEnabled ? (
          <>
            <GoogleSignInButton label="Continue with Google" pending={pending} onClick={() => void handleGoogleSignIn()} />
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden>
                <div className="w-full border-t border-[var(--border)]" />
              </div>
              <div className="relative flex justify-center text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                <span className="bg-white/60 px-2 dark:bg-slate-900/50">or email</span>
              </div>
            </div>
          </>
        ) : null}
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">Email</label>
            <input
              type="email"
              autoComplete="email"
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">Password</label>
            <input
              type="password"
              autoComplete="current-password"
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={firebaseEnabled ? "••••••••" : "Optional in demo mode"}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">
              {firebaseEnabled ? "Fallback role (if profile not in Firestore yet)" : "Role"}
            </label>
            <select
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={roleFallback}
              onChange={(e) => setRoleFallback(e.target.value as UserRole)}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="parent">Parent</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={pending || (firebaseEnabled && !password)}
            className="w-full rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {pending ? "Signing in…" : "Continue"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-[var(--muted)]">
          No account?{" "}
          <Link href="/register" className="font-semibold text-[var(--accent)] hover:underline">
            Register
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
