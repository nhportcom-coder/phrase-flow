"use client";

import { useMemo } from "react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PhraseCardSkeleton } from "@/components/ui/Skeleton";

export default function FavoritesPage() {
  const { byId, loading } = usePhrases();
  const favorites = useAppStore((s) => s.favorites);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const favoritePhrases = useMemo(
    () => favorites.map((id) => byId.get(id)).filter(Boolean),
    [favorites, byId]
  );

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Favorites</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Phrases you&apos;ve saved to revisit later ({favoritePhrases.length})
        </p>
      </div>

      {!hasHydrated || loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <PhraseCardSkeleton key={i} />
          ))}
        </div>
      ) : favoritePhrases.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {favoritePhrases.map((p) => p && <PhraseCard key={p.id} phrase={p} />)}
        </div>
      ) : (
        <EmptyState
          emoji="🤍"
          title="No favorites yet"
          description="Your favorite phrases will appear here. Tap the heart icon on any phrase to save it."
          actionLabel="Explore Phrases"
          actionHref="/explore"
        />
      )}
    </div>
  );
}
