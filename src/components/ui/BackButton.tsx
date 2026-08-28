"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function BackButton({
  fallbackHref = "/",
  label = "Back",
  className,
}: {
  fallbackHref?: string;
  label?: string;
  className?: string;
}) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      className={cn(
        "press-scale flex items-center gap-1 rounded-full bg-white/70 py-2 pl-2 pr-3.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-black/5 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10",
        className
      )}
    >
      <ChevronLeft className="h-5 w-5" />
      {label}
    </button>
  );
}
