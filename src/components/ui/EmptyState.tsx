"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function EmptyState({
  emoji,
  title,
  description,
  actionLabel,
  actionHref,
  className,
}: {
  emoji: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300/70 bg-white/40 px-6 py-14 text-center dark:border-white/10 dark:bg-white/5",
        className
      )}
    >
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 text-3xl dark:from-indigo-500/20 dark:to-purple-500/20">
        {emoji}
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="press-scale mt-5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
