import { NextRequest, NextResponse } from "next/server";
import { deleteBpuItem, updateBpuItem } from "@/lib/static-store";
import { z } from "zod";

export const dynamic = "force-dynamic";

const patchBpuSchema = z.object({
  defaultPriceMad: z.coerce.number().min(0).max(100_000_000).optional(),
  priceTrend: z.enum(["up", "down", "stable"]).optional(),
  supplierNote: z.string().trim().max(160).nullable().optional(),
  densityOrNorm: z.string().trim().max(120).nullable().optional(),
  nameFr: z.string().trim().min(2).max(200).optional(),
  nameAr: z.string().trim().min(1).max(200).optional(),
  nameEn: z.string().trim().min(1).max(200).optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) {
      return NextResponse.json({ error: "Invalid BPU item ID." }, { status: 400 });
    }

    const body = await request.json();
    const parsed = patchBpuSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = updateBpuItem(numId, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "BPU item not found." }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("PATCH /api/bpu/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update BPU item." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) {
      return NextResponse.json({ error: "Invalid BPU item ID." }, { status: 400 });
    }

    const deleted = deleteBpuItem(numId);
    if (!deleted) {
      return NextResponse.json({ error: "BPU item not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: numId });
  } catch (err) {
    console.error("DELETE /api/bpu/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete BPU item." },
      { status: 500 }
    );
  }
}
