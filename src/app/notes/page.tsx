"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Trash2, Pencil, Check, X } from "lucide-react";
import { usePhrases } from "@/lib/PhrasesProvider";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/ui/GlassCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/utils";

export default function NotesPage() {
  const { byId } = usePhrases();
  const notes = useAppStore((s) => s.notes);
  const addOrUpdateNote = useAppStore((s) => s.addOrUpdateNote);
  const deleteNote = useAppStore((s) => s.deleteNote);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const noteList = useMemo(() => {
    return Object.values(notes)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .filter((n) => {
        const phrase = byId.get(n.phraseId);
        const q = query.toLowerCase();
        if (!q) return true;
        return (
          phrase?.phrase.toLowerCase().includes(q) || n.text.toLowerCase().includes(q)
        );
      });
  }, [notes, byId, query]);

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notes</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your personal notes on phrases ({noteList.length})
        </p>
      </div>

      <div className="glass-card flex items-center gap-2 rounded-2xl px-4 py-3">
        <Search className="h-4.5 w-4.5 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your notes…"
          className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 dark:text-slate-100"
        />
      </div>

      {noteList.length ? (
        <div className="space-y-3">
          {noteList.map((note) => {
            const phrase = byId.get(note.phraseId);
            const isEditing = editingId === note.phraseId;
            return (
              <GlassCard key={note.phraseId} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/phrase/${note.phraseId}`}
                    className="font-semibold text-slate-900 hover:underline dark:text-white"
                  >
                    {phrase?.phrase || "Unknown phrase"}
                  </Link>
                  <div className="flex shrink-0 gap-1.5">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => {
                            if (draft.trim()) addOrUpdateNote(note.phraseId, draft.trim());
                            setEditingId(null);
                          }}
                          className="press-scale grid h-8 w-8 place-items-center rounded-full bg-emerald-500/10 text-emerald-600"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="press-scale grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-white/10"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(note.phraseId);
                            setDraft(note.text);
                          }}
                          aria-label="Edit note"
                          className="press-scale grid h-8 w-8 place-items-center rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteNote(note.phraseId)}
                          aria-label="Delete note"
                          className="press-scale grid h-8 w-8 place-items-center rounded-full bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isEditing ? (
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={3}
                    className="mt-2.5 w-full rounded-2xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  />
                ) : (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{note.text}</p>
                )}

                <p className="mt-2.5 text-xs text-slate-400">
                  Updated {formatDate(note.updatedAt)}
                </p>
              </GlassCard>
            );
          })}
        </div>
      ) : (
        <EmptyState
          emoji="📝"
          title="No notes yet"
          description="Start taking notes while learning phrases to remember your own context."
          actionLabel="Explore Phrases"
          actionHref="/explore"
        />
      )}
    </div>
  );
}
