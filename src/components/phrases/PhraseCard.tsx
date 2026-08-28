"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Phrase } from "@/data/phrases";
import { FavoriteButton } from "./FavoriteButton";
import { useAppStore } from "@/store/useAppStore";
import { cn, DIFFICULTY_COLORS } from "@/lib/utils";

export function PhraseCard({ phrase, index = 0 }: { phrase: Phrase; index?: number }) {
  const isCompleted = useAppStore((s) => Boolean(s.completed[phrase.id]));

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        href={`/phrase/${phrase.id}`}
        className="press-scale glass-card group relative block rounded-3xl p-5 transition-shadow hover:shadow-xl"
      >
        {isCompleted && (
          <div className="absolute right-4 top-4 text-emerald-500">
            <CheckCircle2 className="h-5 w-5" fill="currentColor" fillOpacity={0.15} />
          </div>
        )}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
              DIFFICULTY_COLORS[phrase.difficulty]
            )}
          >
            {phrase.difficulty}
          </span>
          <span className="truncate rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">
            {phrase.category}
          </span>
        </div>

        <h3 className="mt-3 pr-8 text-lg font-semibold leading-snug text-slate-900 dark:text-white">
          {phrase.phrase}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
          {phrase.meaningEnglish}
        </p>
        <p className="mt-1 line-clamp-1 text-sm text-slate-500 dark:text-slate-400">
          {phrase.meaningBangla}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <FavoriteButton phraseId={phrase.id} size="sm" />
          <span className="flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            Learn
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
