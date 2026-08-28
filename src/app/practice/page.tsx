"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { BackButton } from "@/components/ui/BackButton";
import { PracticeQuiz } from "@/components/practice/PracticeQuiz";

function PracticeContent() {
  const params = useSearchParams();
  const { phrases, loading } = usePhrases();
  const completed = useAppStore((s) => s.completed);

  const mode = params.get("mode") || "random";
  const count = Number(params.get("count") || 10);

  const set = useMemo(() => {
    if (!phrases.length) return [];
    if (mode === "review") {
      const learnedIds = Object.keys(completed);
      const learned = phrases.filter((p) => learnedIds.includes(p.id));
      return [...learned].sort(() => Math.random() - 0.5).slice(0, count);
    }
    return [...phrases].sort(() => Math.random() - 0.5).slice(0, count);
  }, [phrases, completed, mode, count]);

  return (
    <div className="pb-8">
      <div className="mb-5">
        <BackButton fallbackHref="/learn" />
      </div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">
        {mode === "review" ? "Review Session" : "Practice Mode"}
      </h1>
      <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
        Answer each question to test your understanding.
      </p>
      {!loading && <PracticeQuiz phrases={set} allPhrases={phrases} />}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={null}>
      <PracticeContent />
    </Suspense>
  );
}
