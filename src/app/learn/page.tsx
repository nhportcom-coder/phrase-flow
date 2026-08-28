"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Target, Sparkles, RotateCcw, Flame, ArrowRight } from "lucide-react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { cn, toDateKey } from "@/lib/utils";

const GOAL_OPTIONS = [5, 10, 15, 20];
const REVIEW_OPTIONS = [5, 10, 20];

export default function LearnPage() {
  const { phrases, loading } = usePhrases();
  const completed = useAppStore((s) => s.completed);
  const dailyGoal = useAppStore((s) => s.dailyGoal);
  const setDailyGoal = useAppStore((s) => s.setDailyGoal);
  const history = useAppStore((s) => s.history);
  const currentStreak = useAppStore((s) => s.currentStreak);
  const longestStreak = useAppStore((s) => s.longestStreak);

  const completedCount = Object.keys(completed).length;
  const total = phrases.length || 1;
  const remaining = total - completedCount;
  const progress = Math.round((completedCount / total) * 100);
  const todayLearned = history[toDateKey(new Date())] || 0;
  const goalProgress = Math.min(100, Math.round((todayLearned / dailyGoal) * 100));

  const continueLearning = useMemo(
    () => phrases.filter((p) => !completed[p.id]).slice(0, 6),
    [phrases, completed]
  );

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Learning Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Track your progress and keep the momentum going.
        </p>
      </div>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <GlassCard className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Phrases</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{total}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Completed</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{completedCount}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Remaining</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{remaining}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Progress</p>
          <p className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">{progress}%</p>
        </GlassCard>
      </section>

      <GlassCard className="p-5">
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">Overall Progress</p>
        <ProgressBar value={progress} />
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {completedCount} / {total} phrases completed
        </p>
      </GlassCard>

      {/* Daily goal */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <Target className="h-4 w-4 text-indigo-500" /> Daily Learning Goal
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {todayLearned} / {dailyGoal} <span className="text-sm font-medium text-slate-400">today</span>
        </p>
        <ProgressBar value={goalProgress} className="mt-3" gradient="from-emerald-500 to-teal-500" />
        {goalProgress >= 100 && (
          <p className="mt-2 text-xs font-semibold text-emerald-500">
            Great job! You learned {todayLearned} phrases today. 🎉
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g}
              onClick={() => setDailyGoal(g)}
              className={cn(
                "press-scale rounded-full border px-4 py-2 text-sm font-medium",
                dailyGoal === g
                  ? "border-transparent bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                  : "border-black/5 bg-white/70 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              )}
            >
              {g}/day
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Streak */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <Flame className="h-4 w-4 text-orange-500" /> Learning Streak
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-orange-50/80 p-4 text-center dark:bg-orange-500/10">
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{currentStreak}🔥</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Current Streak</p>
          </div>
          <div className="rounded-2xl bg-indigo-50/80 p-4 text-center dark:bg-indigo-500/10">
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{longestStreak}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Longest Streak</p>
          </div>
        </div>
      </GlassCard>

      {/* Practice / review */}
      <section className="grid gap-4 md:grid-cols-2">
        <GlassCard className="p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <Sparkles className="h-4 w-4 text-purple-500" /> Smart Practice
          </div>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Test yourself with a random multiple-choice quiz.
          </p>
          <Link
            href="/practice?mode=random&count=10"
            className="press-scale mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Start Practice <ArrowRight className="h-4 w-4" />
          </Link>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <RotateCcw className="h-4 w-4 text-teal-500" /> Review Today
          </div>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Quickly review phrases you have already learned.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {REVIEW_OPTIONS.map((n) => (
              <Link
                key={n}
                href={`/practice?mode=review&count=${n}`}
                className="press-scale rounded-full border border-black/5 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                {n} phrases
              </Link>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* Continue learning */}
      {!loading && continueLearning.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">Continue Learning</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {continueLearning.map((p) => (
              <PhraseCard key={p.id} phrase={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
