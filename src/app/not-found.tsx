import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <GlassCard className="w-full p-8">
        <div className="text-6xl font-bold tabular-nums text-[var(--accent)]">404</div>
        <h1 className="mt-4 text-xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          That URL does not match a lesson, dashboard, or hub page. Check the spelling or start from home.
        </p>
        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/dashboard/teacher"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] px-5 py-3 text-sm font-semibold"
          >
            <Search className="h-4 w-4" />
            Teacher lessons
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
