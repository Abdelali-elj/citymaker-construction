import { NextRequest, NextResponse } from "next/server";
import { listProjects } from "@/lib/static-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim();
    const featured = searchParams.get("featured") === "true";

    const projects = listProjects({ category, featured });

    return NextResponse.json({
      projects,
      total: projects.length,
    });
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json(
      { error: "Failed to load portfolio projects." },
      { status: 500 }
    );
  }
}
