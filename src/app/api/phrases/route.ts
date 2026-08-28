import { NextResponse } from "next/server";
import { db } from "@/db";
import { phrases } from "@/db/schema";
import { asc } from "drizzle-orm";
import type { Phrase } from "@/data/phrases";
import { PHRASES as FALLBACK_PHRASES } from "@/data/phrases";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(phrases).orderBy(asc(phrases.order));

    if (!rows.length) {
      return NextResponse.json({ phrases: FALLBACK_PHRASES, source: "fallback" });
    }

    const mapped: Phrase[] = rows.map((r) => ({
      id: r.id,
      phrase: r.phrase,
      meaningEnglish: r.meaningEnglish,
      meaningBangla: r.meaningBangla,
      teacherExplanationEnglish: r.teacherExplanationEnglish,
      teacherExplanationBangla: r.teacherExplanationBangla,
      pronunciation: r.pronunciation,
      examples: r.examples as Phrase["examples"],
      usage: r.usage,
      usageBangla: r.usageBangla,
      category: r.category,
      difficulty: r.difficulty as Phrase["difficulty"],
      commonMistakeEnglish: r.commonMistakeEnglish,
      commonMistakeBangla: r.commonMistakeBangla,
      similarPhrases: r.similarPhrases as string[],
      order: r.order,
      popularity: r.popularity,
    }));

    return NextResponse.json({ phrases: mapped, source: "db" });
  } catch {
    // DB not reachable / not seeded yet — fall back to bundled dataset so the
    // app still works immediately (per the "demo mode" requirement).
    return NextResponse.json({ phrases: FALLBACK_PHRASES, source: "fallback" });
  }
}
