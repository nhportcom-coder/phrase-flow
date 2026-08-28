"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Phrase } from "@/data/phrases";
import { PHRASES as FALLBACK_PHRASES } from "@/data/phrases";

interface PhrasesContextValue {
  phrases: Phrase[];
  loading: boolean;
  byId: Map<string, Phrase>;
}

const PhrasesContext = createContext<PhrasesContextValue>({
  phrases: FALLBACK_PHRASES,
  loading: true,
  byId: new Map(FALLBACK_PHRASES.map((p) => [p.id, p])),
});

export function PhrasesProvider({ children }: { children: React.ReactNode }) {
  const [phrases, setPhrases] = useState<Phrase[]>(FALLBACK_PHRASES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/phrases")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.phrases) && data.phrases.length) {
          setPhrases(data.phrases);
        }
      })
      .catch(() => {
        /* keep bundled fallback */
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const byId = useMemo(() => new Map(phrases.map((p) => [p.id, p])), [phrases]);

  return (
    <PhrasesContext.Provider value={{ phrases, loading, byId }}>
      {children}
    </PhrasesContext.Provider>
  );
}

export function usePhrases() {
  return useContext(PhrasesContext);
}
