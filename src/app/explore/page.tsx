"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { Chip } from "@/components/ui/Chip";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { PhraseCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { CATEGORIES } from "@/data/phrases";

const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];
const SORTS = [
  { id: "newest", label: "Newest" },
  { id: "popular", label: "Popular" },
  { id: "difficulty", label: "Difficulty" },
  { id: "alphabetical", label: "A–Z" },
];

function ExploreContent() {
  const params = useSearchParams();
  const { phrases, loading } = usePhrases();
  const addRecentSearch = useAppStore((s) => s.addRecentSearch);
  const recentSearches = useAppStore((s) => s.recentSearches);
  const clearRecentSearches = useAppStore((s) => s.clearRecentSearches);

  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [category, setCategory] = useState(params.get("category") || "All");
  const [difficulty, setDifficulty] = useState("All");
  const [sort, setSort] = useState(params.get("sort") || "newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...phrases];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.phrase.toLowerCase().includes(q) ||
          p.meaningEnglish.toLowerCase().includes(q) ||
          p.meaningBangla.includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (difficulty !== "All") list = list.filter((p) => p.difficulty === difficulty);

    switch (sort) {
      case "popular":
        list.sort((a, b) => b.popularity - a.popularity);
        break;
      case "difficulty": {
        const rank: Record<string, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 };
        list.sort((a, b) => rank[a.difficulty] - rank[b.difficulty]);
        break;
      }
      case "alphabetical":
        list.sort((a, b) => a.phrase.localeCompare(b.phrase));
        break;
      default:
        list.sort((a, b) => b.order - a.order);
    }
    return list;
  }, [phrases, query, category, difficulty, sort]);

  const handleSearchCommit = () => {
    if (query.trim()) addRecentSearch(query);
  };

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Explore Phrases</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {phrases.length}+ English phrases with bilingual explanations
        </p>
      </div>

      {/* Search bar */}
      <div className="relative">
        <div className="glass-card flex items-center gap-2 rounded-2xl px-4 py-3">
          <Search className="h-4.5 w-4.5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchCommit()}
            placeholder="Search phrase, meaning, or category…"
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 dark:text-slate-100"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X className="h-4 w-4 text-slate-400" />
            </button>
          )}
          <button
            onClick={() => setShowFilters((v) => !v)}
            aria-label="Toggle filters"
            className="press-scale grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {focused && !query && recentSearches.length > 0 && (
          <div className="glass-card absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 rounded-2xl p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Recent Searches
              </p>
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={clearRecentSearches}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400"
              >
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setQuery(term)}
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {showFilters && (
        <div className="space-y-3">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {DIFFICULTIES.map((d) => (
              <Chip key={d} label={d} active={difficulty === d} onClick={() => setDifficulty(d)} />
            ))}
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <Chip label="All Categories" active={category === "All"} onClick={() => setCategory("All")} />
            {CATEGORIES.map((c) => (
              <Chip key={c} label={c} active={category === c} onClick={() => setCategory(c)} />
            ))}
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {SORTS.map((s) => (
              <Chip key={s.id} label={s.label} active={sort === s.id} onClick={() => setSort(s.id)} />
            ))}
          </div>
        </div>
      )}

      <p className="text-xs font-medium text-slate-400">{filtered.length} results</p>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <PhraseCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => (
            <PhraseCard key={p.id} phrase={p} index={idx} />
          ))}
        </div>
      ) : (
        <EmptyState
          emoji="🔍"
          title="No phrases found"
          description="Try a different search term or clear your filters."
        />
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={null}>
      <ExploreContent />
    </Suspense>
  );
}
