"use client";

import Link from "next/link";
import {
  Heart,
  BookMarked,
  NotebookPen,
  Flame,
  Trophy,
  ChevronRight,
  LogOut,
  LogIn,
  Settings as SettingsIcon,
} from "lucide-react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { ROADMAP } from "@/data/roadmap";

export default function ProfilePage() {
  const { phrases } = usePhrases();
  const profile = useAppStore((s) => s.profile);
  const favorites = useAppStore((s) => s.favorites);
  const completed = useAppStore((s) => s.completed);
  const notes = useAppStore((s) => s.notes);
  const currentStreak = useAppStore((s) => s.currentStreak);
  const longestStreak = useAppStore((s) => s.longestStreak);
  const dailyGoal = useAppStore((s) => s.dailyGoal);
  const currentRoadmapLevel = useAppStore((s) => s.currentRoadmapLevel);
  const logout = useAppStore((s) => s.logout);

  const level = ROADMAP.find((l) => l.id === currentRoadmapLevel) || ROADMAP[0];
  const total = phrases.length || 1;
  const progress = Math.round((Object.keys(completed).length / total) * 100);

  return (
    <div className="space-y-6 pb-6">
      <GlassCard className="p-6 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-4xl shadow-lg">
          {profile.avatarEmoji}
        </div>
        <h1 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">{profile.name}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {profile.isLoggedIn ? profile.email : "Guest mode — sign in to sync your progress"}
        </p>

        {profile.isLoggedIn ? (
          <button
            onClick={logout}
            className="press-scale mt-4 inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-500"
          >
            <LogOut className="h-4 w-4" /> Log Out
          </button>
        ) : (
          <Link
            href="/login"
            className="press-scale mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white"
          >
            <LogIn className="h-4 w-4" /> Sign In
          </Link>
        )}
      </GlassCard>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Learned", value: Object.keys(completed).length, icon: BookMarked, color: "text-indigo-500" },
          { label: "Favorites", value: favorites.length, icon: Heart, color: "text-rose-500" },
          { label: "Notes", value: Object.keys(notes).length, icon: NotebookPen, color: "text-emerald-500" },
          { label: "Streak", value: currentStreak, icon: Flame, color: "text-orange-500" },
        ].map((s) => (
          <GlassCard key={s.label} className="p-4 text-center">
            <s.icon className={`mx-auto h-5 w-5 ${s.color}`} />
            <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </GlassCard>
        ))}
      </section>

      <GlassCard className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <Trophy className="h-4 w-4 text-amber-500" /> Longest Streak
        </div>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{longestStreak} days</p>
      </GlassCard>

      <Link href={`/roadmap/${level.id}`} className="press-scale block">
        <GlassCard className="flex items-center justify-between p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">Current Level</p>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              {level.emoji} {level.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Overall progress {progress}%</p>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </GlassCard>
      </Link>

      <GlassCard className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Daily Learning Goal</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{dailyGoal} phrases per day</p>
        </div>
        <Link
          href="/settings"
          className="press-scale flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400"
        >
          <SettingsIcon className="h-3.5 w-3.5" /> Settings
        </Link>
      </GlassCard>
    </div>
  );
}
