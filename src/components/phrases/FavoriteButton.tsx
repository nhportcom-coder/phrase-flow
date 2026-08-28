"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  phraseId,
  size = "md",
  className,
}: {
  phraseId: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const isFavorite = useAppStore((s) => s.favorites.includes(phraseId));
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const [animate, setAnimate] = useState(false);

  const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };
  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <button
      type="button"
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(phraseId);
        setAnimate(true);
        setTimeout(() => setAnimate(false), 450);
      }}
      className={cn(
        "press-scale grid shrink-0 place-items-center rounded-full transition-colors",
        isFavorite
          ? "bg-rose-500/10 text-rose-500"
          : "bg-black/5 text-slate-500 hover:bg-black/10 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20",
        sizes[size],
        className
      )}
    >
      <Heart
        className={cn(iconSizes[size], animate && "animate-heart-pop")}
        fill={isFavorite ? "currentColor" : "none"}
        strokeWidth={2}
      />
    </button>
  );
}
