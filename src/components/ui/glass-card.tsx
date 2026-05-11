import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/15 bg-white/60 p-6 shadow-[0_8px_40px_rgba(31,38,135,0.15)] backdrop-blur-xl",
        "dark:border-white/10 dark:bg-slate-900/50 dark:shadow-[0_8px_40px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
