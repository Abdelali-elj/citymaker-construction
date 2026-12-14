import "dotenv/config";
import { db } from "./index";
import { bpuItems, projects, quotes, quoteItems } from "./schema";
import { SEED_BPU_ITEMS, SEED_PROJECTS, SEED_SAMPLE_QUOTES } from "./seed-data";
import { count, eq } from "drizzle-orm";

export async function runSeed() {
  // 1. Seed BPU items idempotently
  for (const item of SEED_BPU_ITEMS) {
    await db
      .insert(bpuItems)
      .values(item)
      .onConflictDoNothing({ target: bpuItems.code });
  }

  // 2. Seed Projects idempotently
  for (const proj of SEED_PROJECTS) {
    await db
      .insert(projects)
      .values(proj)
      .onConflictDoNothing({ target: projects.slug });
  }

  // 3. Seed sample Quotes only if quotes table has none of those references
  const [{ value: existingQuotesCount }] = await db
    .select({ value: count() })
    .from(quotes);

  if (existingQuotesCount === 0) {
    const allBpu = await db.select().from(bpuItems);
    const byCode = new Map(allBpu.map((b) => [b.code, b]));

    for (const q of SEED_SAMPLE_QUOTES) {
      const existing = await db
        .select({ id: quotes.id })
        .from(quotes)
        .where(eq(quotes.reference, q.reference));

      if (existing.length > 0) continue;

      let totalHt = 0;
      const computedLines = q.lines
        .map((line, idx) => {
          const ref = byCode.get(line.code);
          if (!ref) return null;
          const sub = Number((line.quantity * line.unitPriceMad).toFixed(2));
          totalHt += sub;
          return {
            bpuItemId: ref.id,
            code: ref.code,
            category: ref.category,
            labelFr: ref.nameFr,
            labelAr: ref.nameAr,
            labelEn: ref.nameEn,
            unit: ref.unit,
            quantity: line.quantity.toFixed(2),
            unitPriceMad: line.unitPriceMad.toFixed(2),
            subtotalMad: sub.toFixed(2),
            sortOrder: (idx + 1) * 10,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const tvaRateNum = Number(q.tvaRate);
      const totalTva = Number(((totalHt * tvaRateNum) / 100).toFixed(2));
      const totalTtc = Number((totalHt + totalTva).toFixed(2));

      const [inserted] = await db
        .insert(quotes)
        .values({
          reference: q.reference,
          projectTitle: q.projectTitle,
          clientName: q.clientName,
          clientEmail: q.clientEmail,
          clientPhone: q.clientPhone,
          projectLocation: q.projectLocation,
          projectSurfaceM2: q.projectSurfaceM2,
          currency: q.currency,
          exchangeRate: q.exchangeRate,
          tvaRate: q.tvaRate,
          totalHtMad: totalHt.toFixed(2),
          totalTvaMad: totalTva.toFixed(2),
          totalTtcMad: totalTtc.toFixed(2),
          language: q.language,
          notes: q.notes,
        })
        .returning({ id: quotes.id });

      if (inserted && computedLines.length > 0) {
        await db.insert(quoteItems).values(
          computedLines.map((l) => ({
            ...l,
            quoteId: inserted.id,
          }))
        );
      }
    }
  }
}

// Allow running directly: `npx tsx src/db/seed.ts`
const isDirectExecution =
  typeof process !== "undefined" &&
  process.argv[1] &&
  process.argv[1].endsWith("seed.ts");

if (isDirectExecution) {
  runSeed()
    .then(() => {
      console.log("CityMaker PostgreSQL database seeded successfully.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}
