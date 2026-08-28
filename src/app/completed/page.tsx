"use client";

import { useMemo } from "react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PhraseCardSkeleton } from "@/components/ui/Skeleton";

export default function CompletedPage() {
  const { phrases, loading } = usePhrases();
  const completed = useAppStore((s) => s.completed);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const completedPhrases = useMemo(() => {
    const entries = Object.entries(completed) as [string, { completedAt: string }][];
    return entries
      .sort((a, b) => new Date(b[1].completedAt).getTime() - new Date(a[1].completedAt).getTime())
      .map(([id]) => phrases.find((p) => p.id === id))
      .filter(Boolean);
  }, [completed, phrases]);

  const total = phrases.length || 1;
  const progress = Math.round((completedPhrases.length / total) * 100);

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Completed</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Phrases you have marked as learned</p>
      </div>

      <GlassCard className="p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {completedPhrases.length} / {phrases.length}
          </p>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{progress}%</p>
        </div>
        <ProgressBar value={progress} className="mt-3" />
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">phrases completed overall</p>
      </GlassCard>

      {!hasHydrated || loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <PhraseCardSkeleton key={i} />
          ))}
        </div>
      ) : completedPhrases.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {completedPhrases.map((p) => p && <PhraseCard key={p.id} phrase={p} />)}
        </div>
      ) : (
        <EmptyState
          emoji="✅"
          title="No completed phrases yet"
          description="You haven't completed any phrases yet. Start learning to track your progress."
          actionLabel="Start Learning"
          actionHref="/explore"
        />
      )}
    </div>
  );
}
