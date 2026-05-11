"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sparkles, SunMedium, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { accountNav, hubNav, primaryNav } from "@/lib/nav";
import { useAuth } from "@/contexts/auth-context";
import { dashboardPathForRole } from "@/lib/firebase/user-profile";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user, profile, firebaseEnabled, loading: authLoading, signOut, effectiveRole, isSignedIn, demoSession } = useAuth();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dashboardHref = effectiveRole ? dashboardPathForRole(effectiveRole) : "/dashboard/student";
  const displayLabel =
    profile?.displayName || user?.displayName || demoSession?.email || user?.email?.split("@")[0] || "Account";
  const filteredHubNav = useMemo(() => {
    if (effectiveRole === "student") {
      return hubNav.filter((item) =>
        [
          "/homework",
          "/portfolio",
          "/achievements",
          "/leaderboards",
          "/certificates",
          "/ai/study-planner",
          "/ai/homework-helper",
          "/ai/story-generator",
          "/messages",
          "/notifications",
        ].includes(item.href),
      );
    }
    if (effectiveRole === "teacher") return hubNav;
    return hubNav;
  }, [effectiveRole]);
  const filteredAccountNav = useMemo(() => {
    if (effectiveRole === "student") {
      return accountNav.filter((item) => !["/dashboard/teacher", "/dashboard/parent", "/dashboard/admin"].includes(item.href));
    }
    if (effectiveRole === "teacher") {
      return accountNav.filter((item) => !["/dashboard/student", "/dashboard/parent", "/dashboard/admin"].includes(item.href));
    }
    return accountNav;
  }, [effectiveRole]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white shadow-[var(--glow)]">
            <Sparkles className="h-5 w-5" />
            <span className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[var(--success)] ring-2 ring-white/70 dark:ring-slate-900" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">NovaLearn AI</div>
            <div className="text-xs text-[var(--muted)]">Years 1–6 • UK-ready</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) =>
            item.children ? (
              <div key={item.label} className="relative group">
                <button
                  type="button"
                  className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--foreground)]/80 hover:bg-white/40 hover:text-[var(--foreground)] dark:hover:bg-white/5"
                >
                  {item.label}
                </button>
                <div className="invisible absolute left-0 top-full z-50 mt-2 w-[280px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 opacity-0 shadow-xl backdrop-blur-xl transition group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-1">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="rounded-xl px-3 py-2 text-sm hover:bg-white/50 dark:hover:bg-white/10"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-medium hover:bg-white/40 dark:hover:bg-white/5",
                  pathname === item.href ? "text-[var(--accent)]" : "text-[var(--foreground)]/80",
                )}
              >
                {item.label}
              </Link>
            ),
          )}

          <div className="relative group">
            <button
              type="button"
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--foreground)]/80 hover:bg-white/40 dark:hover:bg-white/5"
            >
              Hub
            </button>
            <div className="invisible absolute right-0 top-full z-50 mt-2 w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 opacity-0 shadow-xl backdrop-blur-xl transition group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-1 gap-1">
                {filteredHubNav.map((h) => (
                  <Link
                    key={h.href}
                    href={h.href}
                    className="rounded-xl px-3 py-2 text-sm hover:bg-white/50 dark:hover:bg-white/10"
                  >
                    {h.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          {mounted && (
            <button
              type="button"
              aria-label="Toggle theme"
              className="grid h-10 w-10 place-items-center rounded-2xl border border-[var(--border)] bg-white/40 hover:shadow-[var(--glow)] dark:bg-white/5"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          )}
          <Link
            href={isSignedIn ? dashboardHref : "/login"}
            className="hidden rounded-2xl border border-[var(--border)] bg-white/40 px-3 py-2 text-sm font-semibold hover:bg-white/70 dark:bg-white/5 dark:hover:bg-white/10 sm:inline-flex"
          >
            {authLoading && firebaseEnabled ? "…" : isSignedIn ? displayLabel : "Login"}
          </Link>
          {isSignedIn ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="hidden rounded-2xl border border-[var(--border)] bg-white/40 px-3 py-2 text-sm font-semibold hover:bg-white/70 dark:bg-white/5 dark:hover:bg-white/10 sm:inline-flex"
            >
              Sign out
            </button>
          ) : (
            <Link
              href="/register"
              className="hidden rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white shadow-lg sm:inline-flex"
            >
              Join free trial
            </Link>
          )}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border)] bg-white/40 dark:bg-white/5 lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-[var(--border)] bg-[var(--card)]/95 p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="text-sm font-semibold">Menu</div>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-2">
              {[...primaryNav, ...filteredHubNav, ...filteredAccountNav].map((item) => (
                <div key={`${item.label}-${item.href}`} className="grid gap-2">
                  <Link href={item.href} onClick={() => setOpen(false)} className="rounded-xl bg-white/50 px-3 py-2 text-sm dark:bg-white/5">
                    {item.label}
                  </Link>
                  {item.children?.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-[var(--muted)]">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ))}
              {isSignedIn && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    void signOut();
                  }}
                  className="rounded-xl border border-[var(--border)] px-3 py-2 text-left text-sm font-semibold"
                >
                  Sign out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
