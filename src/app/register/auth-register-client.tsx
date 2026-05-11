"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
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
import { getLessonsForYear, type YearGroup } from "@/lib/curriculum";

const registerRoles: UserRole[] = ["student", "teacher", "parent"];

export function AuthRegisterClient() {
  const router = useRouter();
  const { firebaseEnabled } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [school, setSchool] = useState("Nova Primary");
  const [firstName, setFirstName] = useState("");
  const [yearGroup, setYearGroup] = useState(4);
  const [role, setRole] = useState<UserRole>("student");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const yearActivityPreview = useMemo(() => {
    if (role !== "student") return [];
    const lessons = getLessonsForYear(yearGroup as YearGroup);
    const out: { key: string; title: string; lessonTitle: string; minutes: number; type: string; href: string }[] = [];
    outer: for (const lesson of lessons) {
      for (const a of lesson.activities) {
        out.push({
          key: `${lesson.slug}-${a.id}`,
          title: a.title,
          lessonTitle: lesson.title,
          minutes: a.minutes,
          type: a.type,
          href: `/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=activities`,
        });
        if (out.length >= 12) break outer;
      }
    }
    return out;
  }, [role, yearGroup]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      if (firebaseEnabled) {
        const auth = getFirebaseAuth();
        if (!auth) throw new Error("Firebase Auth is not available.");
        if (password.length < 8) {
          setError("Use at least 8 characters for the password.");
          setPending(false);
          return;
        }
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const displayName = firstName.trim() || email.split("@")[0] || "Learner";
        try {
          await updateProfile(cred.user, { displayName });
        } catch {
          /* Optional; profile below is the source of truth */
        }
        await writeUserProfile(cred.user, {
          displayName,
          role,
          school: school.trim(),
          yearGroup: role === "student" ? yearGroup : undefined,
          email: email.trim(),
        });
        router.push(role === "student" ? studentDashboardHref(yearGroup) : dashboardPathForRole(role));
      } else {
        if (!email.trim()) {
          setError("Enter your email so we can set up your trial session.");
          return;
        }
        localStorage.setItem(
          "novalearn_session",
          JSON.stringify({
            email: email.trim(),
            school,
            role,
            yearGroup: role === "student" ? yearGroup : undefined,
            at: new Date().toISOString(),
          }),
        );
        notifyDemoSessionChanged();
        router.push(role === "student" ? studentDashboardHref(yearGroup) : dashboardPathForRole(role));
      }
    } catch (err: unknown) {
      setError(formatRegistrationError(err));
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleSignUp() {
    setError(null);
    setPending(true);
    try {
      if (!firebaseEnabled) {
        setError("Google sign-up needs Firebase. Configure NEXT_PUBLIC_FIREBASE_* or use trial registration below.");
        return;
      }
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Firebase Auth is not available.");
      const cred = await signInWithGooglePopup(auth);
      const user = cred.user;
      const existing = await fetchUserProfile(user.uid);
      if (!existing) {
        const displayName = firstName.trim() || user.displayName || user.email?.split("@")[0] || "Learner";
        await writeUserProfile(user, {
          displayName,
          role,
          school: school.trim(),
          yearGroup: role === "student" ? yearGroup : undefined,
        });
      }
      const profile = await fetchUserProfile(user.uid);
      const finalRole = profile?.role ?? role;
      const studentYear = finalRole === "student" ? (profile?.yearGroup ?? yearGroup) : null;
      router.push(finalRole === "student" ? studentDashboardHref(studentYear) : dashboardPathForRole(finalRole));
    } catch (err: unknown) {
      setError(formatRegistrationError(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Create account</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        {firebaseEnabled
          ? "Creates a Firebase Auth user and a Firestore profile document at users/{uid}. You can also use Google. Enable the Google provider in the Firebase Console (Authentication → Sign-in method)."
          : "Demo mode without Firebase: only a browser session is stored. Configure NEXT_PUBLIC_FIREBASE_* for production sign-up."}
      </p>
      <GlassCard className="mt-8 p-6 space-y-6">
        {firebaseEnabled ? (
          <>
            <GoogleSignInButton label="Sign up with Google" pending={pending} onClick={() => void handleGoogleSignUp()} />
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
          {!firebaseEnabled && (
            <div>
              <label className="text-xs font-semibold text-[var(--muted)]">Email (for your trial session)</label>
              <input
                type="email"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          )}
          {firebaseEnabled && (
            <>
              <div>
                <label className="text-xs font-semibold text-[var(--muted)]">Email</label>
                <input
                  type="email"
                  autoComplete="email"
                  required={firebaseEnabled}
                  className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--muted)]">Password (min 8 characters)</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  required={firebaseEnabled}
                  className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </>
          )}
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">School name</label>
            <input
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">First name or display name</label>
            <input
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Alex"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--muted)]">Account type</label>
            <select
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
            >
              {registerRoles.map((r) => (
                <option key={r} value={r}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </option>
              ))}
            </select>
          </div>
          {role === "student" && (
            <div>
              <label className="text-xs font-semibold text-[var(--muted)]">Year group</label>
              <select
                className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
                value={yearGroup}
                onChange={(e) => setYearGroup(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6].map((y) => (
                  <option key={y} value={y}>
                    Year {y}
                  </option>
                ))}
              </select>
            </div>
          )}
          {role === "student" && yearActivityPreview.length > 0 && (
            <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 dark:bg-white/5">
              <div className="text-xs font-semibold text-[var(--muted)]">Year {yearGroup} — sample activities</div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                After you join, your pupil hub will focus on <strong>Year {yearGroup}</strong> lessons and activities. Pick another year above to see how the list changes.
              </p>
              <ul className="mt-3 max-h-52 space-y-2 overflow-y-auto text-sm">
                {yearActivityPreview.map((row) => (
                  <li key={row.key}>
                    <Link
                      href={row.href}
                      className="block rounded-xl border border-transparent px-2 py-1.5 hover:border-[var(--border)] hover:bg-white/60 dark:hover:bg-white/10"
                    >
                      <span className="font-medium text-[var(--foreground)]">{row.title}</span>
                      <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                        {row.lessonTitle} · {row.minutes} min · {row.type.replaceAll("-", " ")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {pending ? "Creating account…" : firebaseEnabled ? "Create Firebase account" : "Start trial class"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-[var(--muted)]">
          Already joined?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
            Login
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
