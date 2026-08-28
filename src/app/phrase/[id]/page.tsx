"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Lightbulb,
  MessageSquareQuote,
  AlertTriangle,
  Link2,
  NotebookPen,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { BackButton } from "@/components/ui/BackButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { FavoriteButton } from "@/components/phrases/FavoriteButton";
import { CompleteButton } from "@/components/phrases/CompleteButton";
import { SoundButton } from "@/components/phrases/SoundButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { DIFFICULTY_COLORS, cn } from "@/lib/utils";

export default function PhraseDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { byId, phrases, loading } = usePhrases();
  const notes = useAppStore((s) => s.notes);
  const addOrUpdateNote = useAppStore((s) => s.addOrUpdateNote);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const phrase = byId.get(params.id);

  if (!loading && !phrase) {
    return (
      <div className="pt-4">
        <BackButton />
        <EmptyState
          className="mt-6"
          emoji="😕"
          title="Phrase not found"
          description="This phrase may have been removed. Explore other phrases instead."
          actionLabel="Explore Phrases"
          actionHref="/explore"
        />
      </div>
    );
  }

  if (!phrase) {
    return <div className="h-64 animate-pulse rounded-3xl bg-white/40" />;
  }

  const existingNote = notes[phrase.id];
  const relatedPhrases = phrase.similarPhrases
    .map((name) => phrases.find((p) => p.phrase === name))
    .filter(Boolean);

  const openNoteEditor = () => {
    setNoteDraft(existingNote?.text || "");
    setNoteOpen(true);
  };

  const saveNote = () => {
    if (!noteDraft.trim()) return;
    addOrUpdateNote(phrase.id, noteDraft.trim());
    setNoteOpen(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <BackButton fallbackHref="/explore" />
        <div className="flex items-center gap-2">
          <FavoriteButton phraseId={phrase.id} />
          <button
            onClick={() => router.push("/practice/" + phrase.id)}
            aria-label="Practice this phrase"
            className="press-scale grid h-10 w-10 place-items-center rounded-full bg-black/5 text-slate-500 dark:bg-white/10 dark:text-slate-300"
          >
            <GraduationCap className="h-5 w-5" />
          </button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("rounded-full px-3 py-1 text-xs font-semibold uppercase", DIFFICULTY_COLORS[phrase.difficulty])}>
            {phrase.difficulty}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">
            {phrase.category}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
          {phrase.phrase}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <SoundButton text={phrase.phrase} />
          <span className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:bg-white/10 dark:text-slate-400">
            🔤 {phrase.pronunciation}
          </span>
        </div>

        {/* Meaning */}
        <GlassCard className="mt-6 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">Meaning</p>
          <p className="mt-1.5 text-base text-slate-800 dark:text-slate-100">{phrase.meaningEnglish}</p>
          <div className="my-3 h-px bg-slate-200/70 dark:bg-white/10" />
          <p className="text-xs font-semibold uppercase tracking-wide text-purple-500">বাংলা অর্থ</p>
          <p className="mt-1.5 text-base text-slate-800 dark:text-slate-100">{phrase.meaningBangla}</p>
        </GlassCard>

        {/* Teacher explanation */}
        <GlassCard className="mt-4 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <span className="text-lg">👨‍🏫</span> Teacher Explanation
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {phrase.teacherExplanationEnglish}
          </p>
          <div className="my-3 h-px bg-slate-200/70 dark:bg-white/10" />
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {phrase.teacherExplanationBangla}
          </p>
        </GlassCard>

        {/* Examples */}
        <GlassCard className="mt-4 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <MessageSquareQuote className="h-4 w-4 text-indigo-500" /> Examples
          </div>
          <div className="mt-3 space-y-3">
            {phrase.examples.map((ex, i) => (
              <div key={i} className="rounded-2xl bg-slate-50/80 p-4 dark:bg-white/5">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">“{ex.en}”</p>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">বাংলা: {ex.bn}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* When to use */}
        <GlassCard className="mt-4 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <Lightbulb className="h-4 w-4 text-amber-500" /> When to Use
          </div>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">{phrase.usage}</p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{phrase.usageBangla}</p>
        </GlassCard>

        {/* Common mistakes */}
        <GlassCard className="mt-4 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <AlertTriangle className="h-4 w-4 text-rose-500" /> Common Mistakes
          </div>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">{phrase.commonMistakeEnglish}</p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{phrase.commonMistakeBangla}</p>
        </GlassCard>

        {/* Similar phrases */}
        {relatedPhrases.length > 0 && (
          <GlassCard className="mt-4 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Link2 className="h-4 w-4 text-indigo-500" /> Similar Phrases
            </div>
            <div className="mt-3 space-y-2">
              {relatedPhrases.map(
                (p) =>
                  p && (
                    <Link
                      key={p.id}
                      href={`/phrase/${p.id}`}
                      className="press-scale flex items-center justify-between rounded-2xl bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-700 dark:bg-white/5 dark:text-slate-200"
                    >
                      {p.phrase}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  )
              )}
            </div>
          </GlassCard>
        )}

        {/* Notes */}
        <GlassCard className="mt-4 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <NotebookPen className="h-4 w-4 text-emerald-500" /> Your Note
            </div>
            <button
              onClick={openNoteEditor}
              className="press-scale rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
            >
              {existingNote ? "Edit Note" : "📝 Add Note"}
            </button>
          </div>
          {existingNote ? (
            <p className="mt-3 rounded-2xl bg-slate-50/80 p-3.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
              {existingNote.text}
            </p>
          ) : (
            <p className="mt-3 text-sm text-slate-400">No notes yet. Add one to remember your own context.</p>
          )}
          {saved && <p className="mt-2 text-xs font-medium text-emerald-500">Note saved ✓</p>}

          {noteOpen && (
            <div className="mt-3 space-y-2">
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                rows={3}
                placeholder="e.g. Use this phrase when talking casually with friends."
                className="w-full rounded-2xl border border-slate-200 bg-white/80 p-3.5 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              />
              <div className="flex gap-2">
                <button
                  onClick={saveNote}
                  className="press-scale rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  Save Note
                </button>
                <button
                  onClick={() => setNoteOpen(false)}
                  className="press-scale rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </GlassCard>

        {/* Practice CTA */}
        <Link
          href={`/practice/${phrase.id}`}
          className="press-scale glass-card mt-4 flex items-center justify-between rounded-3xl p-5"
        >
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Practice this phrase</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Quick quiz to check your understanding</p>
          </div>
          <ChevronRight className="h-5 w-5 text-indigo-500" />
        </Link>

        <div className="sticky bottom-20 mt-6 md:static md:bottom-0">
          <CompleteButton phraseId={phrase.id} full />
        </div>
      </motion.div>
    </div>
  );
}
