"use client";

import Link from "next/link";
import { ChevronRight, Map } from "lucide-react";
import { ROADMAP } from "@/data/roadmap";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

export default function RoadmapPage() {
  const roadmapProgress = useAppStore((s) => s.roadmapProgress);
  const currentRoadmapLevel = useAppStore((s) => s.currentRoadmapLevel);
  const setCurrentRoadmapLevel = useAppStore((s) => s.setCurrentRoadmapLevel);

  const levelProgress = (levelId: string, topicsCount: number) => {
    const done = Object.values(roadmapProgress[levelId] || {}).filter(Boolean).length;
    return Math.round((done / topicsCount) * 100);
  };

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Map className="h-6 w-6 text-indigo-500" /> English Learning Roadmap
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your journey from absolute beginner to true fluency.
        </p>
      </div>

      <div className="relative">
        <div className="absolute bottom-4 left-6 top-4 w-0.5 bg-gradient-to-b from-emerald-300 via-indigo-300 to-purple-400 dark:opacity-30 md:left-8" />
        <div className="space-y-4">
          {ROADMAP.map((level) => {
            const progress = levelProgress(level.id, level.topics.length);
            const isCurrent = currentRoadmapLevel === level.id;
            return (
              <div key={level.id} className="relative flex gap-4 pl-0 md:gap-5">
                <div
                  className={cn(
                    "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-xl text-white shadow-lg md:h-16 md:w-16 md:text-2xl",
                    level.color
                  )}
                >
                  {level.emoji}
                </div>
                <Link
                  href={`/roadmap/${level.id}`}
                  onClick={() => setCurrentRoadmapLevel(level.id)}
                  className="press-scale flex-1"
                >
                  <GlassCard className={cn("p-4 md:p-5", isCurrent && "ring-2 ring-indigo-400")}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                          Level {level.levelNumber}
                          {isCurrent && " · Current"}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white md:text-lg">
                          {level.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 md:text-sm">
                          {level.subtitle}
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
                    </div>
                    <div className="mt-3">
                      <ProgressBar value={progress} gradient={level.color} />
                      <p className="mt-1.5 text-xs text-slate-400">{progress}% complete · {level.topics.length} topics</p>
                    </div>
                  </GlassCard>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
