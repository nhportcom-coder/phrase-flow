"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function CompleteButton({
  phraseId,
  className,
  full,
}: {
  phraseId: string;
  className?: string;
  full?: boolean;
}) {
  const isCompleted = useAppStore((s) => Boolean(s.completed[phraseId]));
  const markCompleted = useAppStore((s) => s.markCompleted);
  const unmarkCompleted = useAppStore((s) => s.unmarkCompleted);
  const [animate, setAnimate] = useState(false);

  const handleClick = () => {
    if (isCompleted) {
      unmarkCompleted(phraseId);
    } else {
      markCompleted(phraseId);
      setAnimate(true);
      setTimeout(() => setAnimate(false), 400);
    }
  };

  if (full) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "press-scale flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-colors",
          isCompleted
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25",
          className
        )}
      >
        <Check className={cn("h-5 w-5", animate && "animate-check-pop")} />
        {isCompleted ? "Learned" : "Mark as Learned"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={isCompleted ? "Mark as not learned" : "Mark as learned"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleClick();
      }}
      className={cn(
        "press-scale grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors",
        isCompleted
          ? "bg-emerald-500 text-white"
          : "bg-black/5 text-slate-500 hover:bg-black/10 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20",
        className
      )}
    >
      <Check className={cn("h-5 w-5", animate && "animate-check-pop")} />
    </button>
  );
}
