import { NextRequest, NextResponse } from "next/server";
import { createQuote, listQuotes } from "@/lib/static-store";
import { z } from "zod";

export const dynamic = "force-dynamic";

const quoteLineSchema = z.object({
  bpuItemId: z.number().int().positive().nullable().optional(),
  code: z.string().trim().min(1).max(32),
  category: z.enum([
    "terrassement",
    "gros_oeuvre",
    "second_oeuvre",
    "vrd",
    "materials",
  ]),
  labelFr: z.string().trim().min(1).max(200),
  labelAr: z.string().trim().min(1).max(200),
  labelEn: z.string().trim().min(1).max(200),
  unit: z.string().trim().min(1).max(24),
  quantity: z.coerce.number().gt(0).max(100_000_000),
  unitPriceMad: z.coerce.number().min(0).max(100_000_000),
});

const createQuoteSchema = z.object({
  projectTitle: z.string().trim().min(2).max(200),
  clientName: z.string().trim().min(2).max(160),
  clientEmail: z.string().trim().email().max(160).optional().or(z.literal("")),
  clientPhone: z.string().trim().max(60).optional().or(z.literal("")),
  projectLocation: z.string().trim().max(160).optional().or(z.literal("")),
  projectSurfaceM2: z.coerce
    .number()
    .min(0)
    .max(10_000_000)
    .optional()
    .nullable(),
  currency: z.enum(["MAD", "EUR", "USD"]).default("MAD"),
  tvaRate: z.coerce.number().min(0).max(50).default(20),
  language: z.enum(["fr", "ar", "en"]).default("fr"),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  items: z.array(quoteLineSchema).min(1).max(200),
});

export async function GET() {
  try {
    return NextResponse.json({
      quotes: listQuotes(50),
    });
  } catch (err) {
    console.error("GET /api/quotes error:", err);
    return NextResponse.json(
      { error: "Failed to load saved quotes." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createQuoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid quote payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const quote = createQuote(parsed.data);

    return NextResponse.json({ quote }, { status: 201 });
  } catch (err) {
    console.error("POST /api/quotes error:", err);
    return NextResponse.json(
      { error: "Failed to save quote." },
      { status: 500 }
    );
  }
}
