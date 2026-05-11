"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/contexts/auth-context";
import { type UserRole } from "@/lib/firebase/user-profile";

function normalizePortalRole(role: UserRole | null): "teacher" | "student" | "other" | null {
  if (!role) return null;
  if (role === "teacher") return "teacher";
  if (role === "student") return "student";
  return "other";
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { effectiveRole, loading, firebaseEnabled } = useAuth();
  const portal = normalizePortalRole(effectiveRole);

  useEffect(() => {
    if (loading && firebaseEnabled) return;
    if (!portal) return;
    if (portal === "other") return;

    if (pathname.startsWith("/dashboard/teacher") && portal === "student") {
      router.replace("/dashboard/student");
      return;
    }
    if (pathname.startsWith("/dashboard/student") && portal === "teacher") {
      router.replace("/dashboard/teacher");
    }
  }, [pathname, portal, router, loading, firebaseEnabled]);

  const showStudent = portal === "student" || portal === "other" || portal === null;
  const showTeacher = portal === "teacher" || portal === "other" || portal === null;

  return (
    <div className="border-b border-[var(--border)] bg-white/40 dark:bg-white/5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2 sm:px-6">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Portals</span>
        {showStudent && (
          <Link
            href="/dashboard/student"
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold hover:bg-white/60 dark:hover:bg-white/10 ${
              pathname.startsWith("/dashboard/student") ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "text-[var(--foreground)]/80"
            }`}
          >
            Pupil hub
          </Link>
        )}
        {showTeacher && (
          <Link
            href="/dashboard/teacher"
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold hover:bg-white/60 dark:hover:bg-white/10 ${
              pathname.startsWith("/dashboard/teacher") ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "text-[var(--foreground)]/80"
            }`}
          >
            Teacher hub
          </Link>
        )}
        <Link
          href="/dashboard/parent"
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--foreground)]/80 hover:bg-white/60 dark:hover:bg-white/10 ${
            pathname.startsWith("/dashboard/parent") ? "bg-[var(--accent)]/15 text-[var(--accent)]" : ""
          }`}
        >
          Parent
        </Link>
        <Link
          href="/dashboard/admin"
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--foreground)]/80 hover:bg-white/60 dark:hover:bg-white/10 ${
            pathname.startsWith("/dashboard/admin") ? "bg-[var(--accent)]/15 text-[var(--accent)]" : ""
          }`}
        >
          Admin
        </Link>
        {portal === "teacher" && (
          <span className="ml-auto hidden text-xs text-[var(--muted)] sm:inline">Signed in as staff — pupil hub hidden</span>
        )}
        {portal === "student" && (
          <span className="ml-auto hidden text-xs text-[var(--muted)] sm:inline">Signed in as a pupil — teacher hub hidden</span>
        )}
      </div>
      {children}
    </div>
  );
}
