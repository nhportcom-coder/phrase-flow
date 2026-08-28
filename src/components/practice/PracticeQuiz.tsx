"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, PartyPopper } from "lucide-react";
import type { Phrase } from "@/data/phrases";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

interface Question {
  phrase: Phrase;
  options: string[];
  correctIndex: number;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions(phrases: Phrase[], allPhrases: Phrase[]): Question[] {
  return phrases.map((phrase) => {
    const distractors = shuffle(
      allPhrases.filter((p) => p.id !== phrase.id).map((p) => p.meaningEnglish)
    ).slice(0, 3);
    const options = shuffle([phrase.meaningEnglish, ...distractors]);
    return {
      phrase,
      options,
      correctIndex: options.indexOf(phrase.meaningEnglish),
    };
  });
}

export function PracticeQuiz({
  phrases,
  allPhrases,
  onFinish,
}: {
  phrases: Phrase[];
  allPhrases: Phrase[];
  onFinish?: () => void;
}) {
  const router = useRouter();
  const recordPractice = useAppStore((s) => s.recordPractice);
  const markCompleted = useAppStore((s) => s.markCompleted);

  const questions = useMemo(() => buildQuestions(phrases, allPhrases), [phrases, allPhrases]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!questions.length) {
    return (
      <GlassCard className="p-8 text-center text-sm text-slate-500">
        Not enough phrases to build a practice session yet.
      </GlassCard>
    );
  }

  if (finished) {
    return (
      <GlassCard className="p-8 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 text-3xl text-white">
          <PartyPopper className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Great job!</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          You scored {score} / {questions.length} on this practice session.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <button
            onClick={() => {
              setIndex(0);
              setSelected(null);
              setScore(0);
              setFinished(false);
            }}
            className="press-scale rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Practice Again
          </button>
          <button
            onClick={() => (onFinish ? onFinish() : router.push("/learn"))}
            className="press-scale rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300"
          >
            Done
          </button>
        </div>
      </GlassCard>
    );
  }

  const q = questions[index];
  const progress = Math.round((index / questions.length) * 100);

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    const correct = optionIndex === q.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
      markCompleted(q.phrase.id);
    }
    recordPractice(correct);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-400">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>{progress}%</span>
      </div>
      <ProgressBar value={progress} />

      <AnimatePresence mode="wait">
        <motion.div
          key={q.phrase.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
        >
          <GlassCard className="mt-5 p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
              What does this mean?
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              &ldquo;{q.phrase.phrase}&rdquo;
            </h2>

            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, i) => {
                const isCorrect = i === q.correctIndex;
                const isSelected = i === selected;
                let stateClass =
                  "border-slate-200 bg-white/60 dark:border-white/10 dark:bg-white/5";
                if (selected !== null) {
                  if (isCorrect) {
                    stateClass = "border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10";
                  } else if (isSelected) {
                    stateClass = "border-rose-400 bg-rose-50 dark:bg-rose-500/10";
                  }
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    className={cn(
                      "press-scale flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium text-slate-700 transition-colors dark:text-slate-200",
                      stateClass
                    )}
                  >
                    {opt}
                    {selected !== null && isCorrect && (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500" />
                    )}
                    {selected !== null && isSelected && !isCorrect && (
                      <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl bg-indigo-50/80 p-4 text-sm text-slate-600 dark:bg-indigo-500/10 dark:text-slate-300"
              >
                {selected === q.correctIndex ? "🎉 Correct! " : "Not quite — "}
                {q.phrase.teacherExplanationEnglish}
              </motion.div>
            )}

            {selected !== null && (
              <button
                onClick={handleNext}
                className="press-scale mt-5 w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
              >
                {index + 1 >= questions.length ? "Finish" : "Next Question"}
              </button>
            )}
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
