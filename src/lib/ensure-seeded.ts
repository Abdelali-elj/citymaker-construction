import { db } from "@/db";
import { bpuItems, projects } from "@/db/schema";
import { runSeed } from "@/db/seed";
import { count } from "drizzle-orm";

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        const [{ value: bpuCount }] = await db
          .select({ value: count() })
          .from(bpuItems);
        const [{ value: projCount }] = await db
          .select({ value: count() })
          .from(projects);
        if (bpuCount === 0 || projCount === 0) {
          await runSeed();
        }
      } catch (error) {
        // Reset promise so next request retries if DB was temporarily starting
        seedPromise = null;
        throw error;
      }
    })();
  }
  return seedPromise;
}
