"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  Flame,
  Heart,
  CheckCircle2,
  BookMarked,
  ArrowRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { FavoriteButton } from "@/components/phrases/FavoriteButton";
import { CompleteButton } from "@/components/phrases/CompleteButton";
import { SoundButton } from "@/components/phrases/SoundButton";
import { DashboardSkeleton } from "@/components/ui/Skeleton";
import { ROADMAP } from "@/data/roadmap";
import { DIFFICULTY_COLORS, cn, getWeekDates, toDateKey } from "@/lib/utils";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

const CATEGORY_EMOJI: Record<string, string> = {
  Idioms: "💬",
  "Daily Conversation": "🗣️",
  Workplace: "💼",
  Travel: "✈️",
  Social: "🎉",
  Study: "📚",
  Emotions: "❤️",
  "Native Expressions": "🇺🇸",
  "Phrasal Verbs": "🔤",
  Relationships: "💞",
  Money: "💰",
  Time: "⏰",
  "Success & Failure": "🏆",
  Health: "🩺",
  Food: "🍰",
  Weather: "🌦️",
  Technology: "💻",
};

export default function HomePage() {
  const { phrases, loading } = usePhrases();
  const favorites = useAppStore((s) => s.favorites);
  const completed = useAppStore((s) => s.completed);
  const currentStreak = useAppStore((s) => s.currentStreak);
  const dailyGoal = useAppStore((s) => s.dailyGoal);
  const history = useAppStore((s) => s.history);
  const profile = useAppStore((s) => s.profile);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );

  const dailyPhrase = useMemo(() => {
    if (!phrases.length) return null;
    return phrases[dayOfYear % phrases.length];
  }, [phrases, dayOfYear]);

  const popularPhrases = useMemo(
    () => [...phrases].sort((a, b) => b.popularity - a.popularity).slice(0, 10),
    [phrases]
  );

  const recentlyLearned = useMemo(() => {
    const entries = Object.entries(completed) as [string, { completedAt: string }][];
    return entries
      .sort((a, b) => new Date(b[1].completedAt).getTime() - new Date(a[1].completedAt).getTime())
      .slice(0, 6)
      .map(([id]) => phrases.find((p) => p.id === id))
      .filter(Boolean);
  }, [completed, phrases]);

  const favoritePreview = useMemo(
    () => favorites.slice(0, 4).map((id) => phrases.find((p) => p.id === id)).filter(Boolean),
    [favorites, phrases]
  );

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    phrases.forEach((p) => map.set(p.category, (map.get(p.category) || 0) + 1));
    return Array.from(map.entries());
  }, [phrases]);

  const todayCount = toDateKey(new Date());
  const todayLearned = history[todayCount] || 0;
  const goalProgress = Math.min(100, Math.round((todayLearned / dailyGoal) * 100));

  const week = getWeekDates();
  const currentLevel = ROADMAP.find((l) => l.id === "level-1")!;
  const completedCount = Object.keys(completed).length;
  const totalPhrases = phrases.length || 1;
  const overallProgress = Math.round((completedCount / totalPhrases) * 100);

  if (!hasHydrated || loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-7 pb-6">
      {/* Hero */}
      <section>
        <p className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {greeting()}, {profile.isLoggedIn ? profile.name.split(" ")[0] : "there"} 👋
        </p>
        <p className="mt-1 text-[0.95rem] text-slate-500 dark:text-slate-400">
          Ready to improve your English today?
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Learned", value: completedCount, icon: BookMarked, color: "from-indigo-500 to-blue-500" },
          { label: "Completed", value: `${overallProgress}%`, icon: CheckCircle2, color: "from-emerald-500 to-teal-500" },
          { label: "Favorites", value: favorites.length, icon: Heart, color: "from-rose-500 to-pink-500" },
          { label: "Streak", value: `${currentStreak}🔥`, icon: Flame, color: "from-amber-500 to-orange-500" },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <div
              className={cn(
                "mb-2.5 grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-white",
                stat.color
              )}
            >
              <stat.icon className="h-4.5 w-4.5" />
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
          </GlassCard>
        ))}
      </section>

      {/* Daily phrase */}
      {dailyPhrase && (
        <GlassCard className="relative overflow-hidden p-6">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-400/30 to-purple-400/30 blur-2xl" />
          <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" /> Today&apos;s Phrase
          </div>
          <h2 className="relative mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {dailyPhrase.phrase}
          </h2>
          <p className="relative mt-2 max-w-lg text-[0.95rem] text-slate-600 dark:text-slate-300">
            &ldquo;{dailyPhrase.meaningEnglish}&rdquo;
          </p>
          <p className="relative mt-1 max-w-lg text-sm text-slate-500 dark:text-slate-400">
            {dailyPhrase.meaningBangla}
          </p>
          <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href={`/phrase/${dailyPhrase.id}`}
              className="press-scale flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
            >
              Learn Now <ArrowRight className="h-4 w-4" />
            </Link>
            <SoundButton text={dailyPhrase.phrase} />
            <FavoriteButton phraseId={dailyPhrase.id} />
            <CompleteButton phraseId={dailyPhrase.id} />
          </div>
        </GlassCard>
      )}

      {/* Daily goal + streak */}
      <section className="grid gap-4 md:grid-cols-2">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Today&apos;s Goal
            </p>
            <Link href="/learn" className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Adjust
            </Link>
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {todayLearned} / {dailyGoal} <span className="text-sm font-medium text-slate-400">phrases</span>
          </p>
          <ProgressBar value={goalProgress} className="mt-3" gradient="from-emerald-500 to-teal-500" />
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {goalProgress >= 100
              ? "Great job! You hit today's goal. 🎉"
              : `${dailyGoal - todayLearned} more to reach today's goal.`}
          </p>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Weekly Activity</p>
            <span className="flex items-center gap-1 text-xs font-semibold text-orange-500">
              <Flame className="h-3.5 w-3.5" /> {currentStreak} day streak
            </span>
          </div>
          <div className="mt-4 flex justify-between">
            {week.map((d) => {
              const key = toDateKey(d);
              const active = (history[key] || 0) > 0;
              const isToday = key === toDateKey(new Date());
              return (
                <div key={key} className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-medium text-slate-400">
                    {d.toLocaleDateString("en-US", { weekday: "narrow" })}
                  </span>
                  <div
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-xl text-xs font-semibold",
                      active
                        ? "bg-gradient-to-br from-orange-400 to-amber-500 text-white"
                        : "bg-slate-100 text-slate-400 dark:bg-white/10 dark:text-slate-500",
                      isToday && !active && "ring-2 ring-indigo-400"
                    )}
                  >
                    {active ? "🔥" : d.getDate()}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </section>

      {/* Roadmap preview */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">English Roadmap</h2>
          <Link href="/roadmap" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            View all
          </Link>
        </div>
        <GlassCard className={cn("relative overflow-hidden p-6 text-white")}>
          <div className={cn("absolute inset-0 bg-gradient-to-br", currentLevel.color)} />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                Level {currentLevel.levelNumber} · Current
              </p>
              <h3 className="mt-1 text-xl font-bold">{currentLevel.title}</h3>
              <p className="mt-1 text-sm text-white/85">{currentLevel.subtitle}</p>
            </div>
            <div className="text-4xl">{currentLevel.emoji}</div>
          </div>
          <Link
            href={`/roadmap/${currentLevel.id}`}
            className="press-scale relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur"
          >
            Continue Level {currentLevel.levelNumber} <ArrowRight className="h-4 w-4" />
          </Link>
        </GlassCard>
      </section>

      {/* Popular phrases */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-lg font-bold text-slate-900 dark:text-white">
            <TrendingUp className="h-5 w-5 text-indigo-500" /> Popular Phrases
          </h2>
          <Link href="/explore?sort=popular" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            See all
          </Link>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {popularPhrases.map((p) => (
            <Link
              key={p.id}
              href={`/phrase/${p.id}`}
              className="press-scale glass-card w-64 shrink-0 rounded-3xl p-4"
            >
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
                  DIFFICULTY_COLORS[p.difficulty]
                )}
              >
                {p.difficulty}
              </span>
              <p className="mt-2 truncate font-semibold text-slate-900 dark:text-white">{p.phrase}</p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                {p.meaningEnglish}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Browse Categories</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map(([cat, count]) => (
            <Link
              key={cat}
              href={`/explore?category=${encodeURIComponent(cat)}`}
              className="press-scale glass-card flex items-center gap-3 rounded-2xl p-4"
            >
              <span className="text-2xl">{CATEGORY_EMOJI[cat] || "📘"}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{cat}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{count} phrases</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently learned */}
      {recentlyLearned.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recently Learned</h2>
            <Link href="/completed" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              See all
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyLearned.map((p) => p && <PhraseCard key={p.id} phrase={p} />)}
          </div>
        </section>
      )}

      {/* Favorites preview */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Favorites</h2>
          <Link href="/favorites" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            See all
          </Link>
        </div>
        {favoritePreview.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {favoritePreview.map((p) => p && <PhraseCard key={p.id} phrase={p} />)}
          </div>
        ) : (
          <GlassCard className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            You haven&apos;t favorited any phrases yet. Tap the ♡ on any phrase to save it here.
          </GlassCard>
        )}
      </section>
    </div>
  );
}
