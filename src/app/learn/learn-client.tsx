"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { dashboardPathForRole, studentDashboardHref, type UserRole } from "@/lib/firebase/user-profile";

export function LearnClient() {
  const router = useRouter();
  const { isSignedIn, effectiveRole, loading, firebaseEnabled, profile, demoSession } = useAuth();

  useEffect(() => {
    if (loading && firebaseEnabled) return;
    if (!isSignedIn) return;
    const role: UserRole = effectiveRole ?? "student";
    const studentYear =
      role === "student" ? (profile?.yearGroup ?? demoSession?.yearGroup ?? undefined) : undefined;
    router.replace(role === "student" ? studentDashboardHref(studentYear) : dashboardPathForRole(role));
  }, [isSignedIn, effectiveRole, loading, firebaseEnabled, router, profile?.yearGroup, demoSession?.yearGroup]);

  if (loading && firebaseEnabled) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-[var(--muted)]">
        Loading…
      </div>
    );
  }

  if (isSignedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-[var(--muted)]">
        Taking you to your dashboard…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Learn</h1>
      <p className="mt-4 text-[var(--muted)]">
        Sign in to open your pupil or teacher workspace. Until then, you can explore the public curriculum and tools.
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/curriculum"
          className="rounded-2xl border border-[var(--border)] bg-white/50 px-4 py-2 text-sm font-semibold hover:bg-white/80 dark:bg-white/5 dark:hover:bg-white/10"
        >
          Browse curriculum
        </Link>
        <Link
          href="/login"
          className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className="rounded-2xl border border-[var(--border)] px-4 py-2 text-sm font-semibold hover:bg-white/40 dark:hover:bg-white/10"
        >
          Create account
        </Link>
      </ul>
    </div>
  );
}
