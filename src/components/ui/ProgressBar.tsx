"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
  trackClassName,
  gradient = "from-indigo-500 to-purple-500",
}: {
  value: number;
  className?: string;
  trackClassName?: string;
  gradient?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10",
        trackClassName
      )}
    >
      <motion.div
        className={cn("h-full rounded-full bg-gradient-to-r", gradient, className)}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
