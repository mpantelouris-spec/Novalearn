import Link from "next/link";
import { Sparkles } from "lucide-react";
import { CURRICULUM_TOTAL_LESSONS } from "@/lib/curriculum";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--card)]/60 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2 font-semibold">
            <Sparkles className="h-5 w-5 text-[var(--accent)]" />
            NovaLearn AI
          </div>
          <p className="text-sm text-[var(--muted)]">
            UK primary AI & digital intelligence: {CURRICULUM_TOTAL_LESSONS} lessons, coding, game world, quizzes, dashboards, and a guided tutor—built for schools, teachers, parents, and pupils.
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Learn</div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/curriculum">
                Curriculum
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/lesson-viewer">
                Lesson viewer
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/coding">
                Coding Hub
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/games">
                Game World
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/quiz-arena">
                Quiz Arena
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/ai-tutor">
                AI Tutor
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/homework">
                Homework
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Portals</div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/dashboard/student">
                Student dashboard
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/dashboard/teacher">
                Teacher (all lessons)
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/dashboard/parent">
                Parent dashboard
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/dashboard/admin">
                Admin
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/school">
                School management
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Account & safety</div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/login">
                Login
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/register">
                Register
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/settings">
                Settings
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/settings/accessibility">
                Accessibility
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/about">
                About & safety
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--foreground)]" href="/pricing">
                Pricing
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} NovaLearn AI • Digital intelligence for ages 5–11 • Demo deployment
      </div>
    </footer>
  );
}
