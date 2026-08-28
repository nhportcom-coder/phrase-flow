import {
  pgTable,
  text,
  varchar,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

// Master phrase content table. Seeded from src/data/phrases.ts via
// `npm run db:seed` (see scripts/seed-phrases.mjs). The app reads phrases
// through the /api/phrases route which queries this table.
export const phrases = pgTable("phrases", {
  id: varchar("id", { length: 191 }).primaryKey(),
  phrase: text("phrase").notNull(),
  meaningEnglish: text("meaning_english").notNull(),
  meaningBangla: text("meaning_bangla").notNull(),
  teacherExplanationEnglish: text("teacher_explanation_english").notNull(),
  teacherExplanationBangla: text("teacher_explanation_bangla").notNull(),
  pronunciation: text("pronunciation").notNull(),
  examples: jsonb("examples").notNull(),
  usage: text("usage").notNull(),
  usageBangla: text("usage_bangla").notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  difficulty: varchar("difficulty", { length: 32 }).notNull(),
  commonMistakeEnglish: text("common_mistake_english").notNull(),
  commonMistakeBangla: text("common_mistake_bangla").notNull(),
  similarPhrases: jsonb("similar_phrases").notNull(),
  order: integer("order").notNull(),
  popularity: integer("popularity").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type PhraseRow = typeof phrases.$inferSelect;
export type NewPhraseRow = typeof phrases.$inferInsert;
