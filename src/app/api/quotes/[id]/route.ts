import { NextRequest, NextResponse } from "next/server";
import { deleteQuote, getQuoteByIdOrRef } from "@/lib/static-store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const quote = getQuoteByIdOrRef(id);

    if (!quote) {
      return NextResponse.json({ error: "Quote not found." }, { status: 404 });
    }

    return NextResponse.json({ quote });
  } catch (err) {
    console.error("GET /api/quotes/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to load quote." },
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
      return NextResponse.json({ error: "Invalid quote ID." }, { status: 400 });
    }

    const deleted = deleteQuote(numId);
    if (!deleted) {
      return NextResponse.json({ error: "Quote not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: numId });
  } catch (err) {
    console.error("DELETE /api/quotes/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete quote." },
      { status: 500 }
    );
  }
}
