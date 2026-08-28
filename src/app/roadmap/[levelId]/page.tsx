"use client";

import { useParams } from "next/navigation";
import { Check, Clock, Timer } from "lucide-react";
import { ROADMAP } from "@/data/roadmap";
import { useAppStore } from "@/store/useAppStore";
import { BackButton } from "@/components/ui/BackButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";

export default function RoadmapLevelPage() {
  const params = useParams<{ levelId: string }>();
  const level = ROADMAP.find((l) => l.id === params.levelId);
  const roadmapProgress = useAppStore((s) => s.roadmapProgress);
  const toggleRoadmapTopic = useAppStore((s) => s.toggleRoadmapTopic);

  if (!level) {
    return (
      <div>
        <BackButton fallbackHref="/roadmap" />
        <EmptyState
          className="mt-6"
          emoji="🗺️"
          title="Level not found"
          description="Head back to the roadmap to pick a level."
          actionLabel="View Roadmap"
          actionHref="/roadmap"
        />
      </div>
    );
  }

  const levelProgress = roadmapProgress[level.id] || {};
  const doneCount = Object.values(levelProgress).filter(Boolean).length;
  const progress = Math.round((doneCount / level.topics.length) * 100);

  return (
    <div className="pb-8">
      <div className="mb-5">
        <BackButton fallbackHref="/roadmap" />
      </div>

      <GlassCard className={cn("relative overflow-hidden p-6 text-white")}>
        <div className={cn("absolute inset-0 bg-gradient-to-br", level.color)} />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
              Level {level.levelNumber}
            </p>
            <h1 className="mt-1 text-2xl font-bold">{level.title}</h1>
            <p className="mt-1 text-sm text-white/85">{level.subtitle}</p>
            <p className="text-sm text-white/70">{level.subtitleBangla}</p>
          </div>
          <div className="text-5xl">{level.emoji}</div>
        </div>
        <div className="relative mt-5">
          <ProgressBar value={progress} gradient="from-white to-white" trackClassName="bg-white/25" />
          <p className="mt-1.5 text-xs text-white/85">{progress}% complete</p>
        </div>
      </GlassCard>

      <GlassCard className="mt-4 p-5">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{level.description}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {level.descriptionBangla}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 rounded-2xl bg-slate-50/80 px-4 py-2.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
            <Clock className="h-4 w-4 text-indigo-500" /> {level.duration}
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-slate-50/80 px-4 py-2.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
            <Timer className="h-4 w-4 text-purple-500" /> {level.dailyPractice} / day
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mt-4 p-5">
        <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Topics</p>
        <div className="space-y-2">
          {level.topics.map((topic) => {
            const done = Boolean(levelProgress[topic.id]);
            return (
              <button
                key={topic.id}
                onClick={() => toggleRoadmapTopic(level.id, topic.id)}
                className={cn(
                  "press-scale flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors",
                  done
                    ? "border-emerald-300 bg-emerald-50/80 dark:border-emerald-500/30 dark:bg-emerald-500/10"
                    : "border-slate-200/70 bg-white/60 dark:border-white/10 dark:bg-white/5"
                )}
              >
                <div>
                  <p
                    className={cn(
                      "text-sm font-medium",
                      done ? "text-emerald-700 dark:text-emerald-300" : "text-slate-700 dark:text-slate-200"
                    )}
                  >
                    {topic.title}
                  </p>
                  <p className="text-xs text-slate-400">{topic.titleBangla}</p>
                </div>
                <div
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2",
                    done
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-slate-300 dark:border-white/20"
                  )}
                >
                  {done && <Check className="h-3.5 w-3.5" />}
                </div>
              </button>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
