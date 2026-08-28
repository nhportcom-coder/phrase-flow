// Seeds the `phrases` table from the generated data file.
// Run with: node scripts/seed-phrases.mjs
import "dotenv/config";
import { Pool } from "pg";
import fs from "fs";

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is required");

  const PHRASES = JSON.parse(
    fs.readFileSync(new URL("../src/data/phrases.json", import.meta.url))
  );

  const pool = new Pool({ connectionString: databaseUrl });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const p of PHRASES) {
      await client.query(
        `INSERT INTO phrases (
          id, phrase, meaning_english, meaning_bangla,
          teacher_explanation_english, teacher_explanation_bangla,
          pronunciation, examples, usage, usage_bangla, category,
          difficulty, common_mistake_english, common_mistake_bangla,
          similar_phrases, "order", popularity
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
        ON CONFLICT (id) DO UPDATE SET
          phrase = EXCLUDED.phrase,
          meaning_english = EXCLUDED.meaning_english,
          meaning_bangla = EXCLUDED.meaning_bangla,
          teacher_explanation_english = EXCLUDED.teacher_explanation_english,
          teacher_explanation_bangla = EXCLUDED.teacher_explanation_bangla,
          pronunciation = EXCLUDED.pronunciation,
          examples = EXCLUDED.examples,
          usage = EXCLUDED.usage,
          usage_bangla = EXCLUDED.usage_bangla,
          category = EXCLUDED.category,
          difficulty = EXCLUDED.difficulty,
          common_mistake_english = EXCLUDED.common_mistake_english,
          common_mistake_bangla = EXCLUDED.common_mistake_bangla,
          similar_phrases = EXCLUDED.similar_phrases,
          "order" = EXCLUDED."order",
          popularity = EXCLUDED.popularity;`,
        [
          p.id,
          p.phrase,
          p.meaningEnglish,
          p.meaningBangla,
          p.teacherExplanationEnglish,
          p.teacherExplanationBangla,
          p.pronunciation,
          JSON.stringify(p.examples),
          p.usage,
          p.usageBangla,
          p.category,
          p.difficulty,
          p.commonMistakeEnglish,
          p.commonMistakeBangla,
          JSON.stringify(p.similarPhrases),
          p.order,
          p.popularity,
        ]
      );
    }
    await client.query("COMMIT");
    console.log(`Seeded ${PHRASES.length} phrases.`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
