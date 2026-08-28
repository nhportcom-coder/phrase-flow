"use client";

import { useParams } from "next/navigation";
import { usePhrases } from "@/lib/PhrasesProvider";
import { BackButton } from "@/components/ui/BackButton";
import { PracticeQuiz } from "@/components/practice/PracticeQuiz";
import { EmptyState } from "@/components/ui/EmptyState";

export default function SinglePracticePage() {
  const params = useParams<{ id: string }>();
  const { byId, phrases, loading } = usePhrases();
  const phrase = byId.get(params.id);

  return (
    <div className="pb-8">
      <div className="mb-5">
        <BackButton />
      </div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Quick Practice</h1>
      <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
        Test what you just learned.
      </p>
      {!loading && phrase && <PracticeQuiz phrases={[phrase]} allPhrases={phrases} />}
      {!loading && !phrase && (
        <EmptyState emoji="😕" title="Phrase not found" description="Try practicing from the explore page instead." actionHref="/explore" actionLabel="Explore Phrases" />
      )}
    </div>
  );
}
