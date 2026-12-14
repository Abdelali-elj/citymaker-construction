import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { findAttachmentMeta } from "@/lib/static-store";

export const dynamic = "force-dynamic";

const SAFE_UUID_FILE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|dwg|dxf|png|jpg|jpeg)$/i;

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await context.params;
    const base = path.basename(filename);
    if (!SAFE_UUID_FILE.test(base)) {
      return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), "storage", "uploads", base);
    const data = await readFile(filePath);

    const record = findAttachmentMeta(base);
    const downloadName = (record?.original || base).replace(/["\r\n]/g, "_");
    const contentType = record?.mime || "application/octet-stream";

    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${downloadName}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Attachment not found." }, { status: 404 });
  }
}
