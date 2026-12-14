import { NextRequest, NextResponse } from "next/server";
import { createBpuItem, listBpuItems } from "@/lib/static-store";
import { z } from "zod";

export const dynamic = "force-dynamic";

const createBpuSchema = z.object({
  code: z.string().trim().min(2).max(32),
  category: z.enum([
    "terrassement",
    "gros_oeuvre",
    "second_oeuvre",
    "vrd",
    "materials",
  ]),
  isEstimatorDefault: z.boolean().optional().default(false),
  nameFr: z.string().trim().min(2).max(200),
  nameAr: z.string().trim().min(1).max(200).optional(),
  nameEn: z.string().trim().min(1).max(200).optional(),
  specFr: z.string().trim().max(1000).optional().default(""),
  specAr: z.string().trim().max(1000).optional(),
  specEn: z.string().trim().max(1000).optional(),
  unit: z.string().trim().min(1).max(24),
  defaultPriceMad: z.coerce.number().min(0).max(100_000_000),
  densityOrNorm: z.string().trim().max(120).optional().nullable(),
  priceTrend: z.enum(["up", "down", "stable"]).optional().default("stable"),
  supplierNote: z.string().trim().max(160).optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim();
    const q = searchParams.get("q")?.trim();
    const estimatorOnly = searchParams.get("estimatorOnly") === "true";

    const items = listBpuItems({ category, q, estimatorOnly });

    return NextResponse.json({
      items,
      total: items.length,
    });
  } catch (err) {
    console.error("GET /api/bpu error:", err);
    return NextResponse.json(
      { error: "Failed to load BPU catalog items." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createBpuSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid BPU item payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const result = createBpuItem(parsed.data);
    if (result.conflict || !result.item) {
      return NextResponse.json(
        { error: "A BPU item with this code already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json({ item: result.item }, { status: 201 });
  } catch (err) {
    console.error("POST /api/bpu error:", err);
    return NextResponse.json(
      { error: "Failed to create BPU item." },
      { status: 500 }
    );
  }
}
