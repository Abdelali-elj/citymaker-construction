import { NextRequest, NextResponse } from "next/server";
import { createQuoteRequest, listQuoteRequests } from "@/lib/static-store";
import { z } from "zod";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set([".pdf", ".dwg", ".dxf", ".png", ".jpg", ".jpeg"]);
const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

const requestFieldsSchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(60),
  serviceType: z.enum([
    "devis_global",
    "architecture",
    "beton_arme",
    "suivi_chantier",
    "topographie",
    "genie_civil",
  ]),
  projectLocation: z.string().trim().max(160).optional().or(z.literal("")),
  estimatedSurfaceM2: z.string().trim().optional().or(z.literal("")),
  estimatedBudgetMad: z.string().trim().optional().or(z.literal("")),
  linkedQuoteRef: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(3000),
  language: z.enum(["fr", "ar", "en"]).optional().default("fr"),
});

export async function GET() {
  try {
    return NextResponse.json({
      requests: listQuoteRequests(25),
    });
  } catch (err) {
    console.error("GET /api/quote-requests error:", err);
    return NextResponse.json(
      { error: "Failed to fetch quote requests." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let rawFields: Record<string, string> = {};
    let uploadedFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const fieldNames = [
        "fullName",
        "company",
        "email",
        "phone",
        "serviceType",
        "projectLocation",
        "estimatedSurfaceM2",
        "estimatedBudgetMad",
        "linkedQuoteRef",
        "message",
        "language",
      ];
      for (const name of fieldNames) {
        const val = formData.get(name);
        if (typeof val === "string") {
          rawFields[name] = val;
        }
      }
      const fileEntry = formData.get("attachment");
      if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
        uploadedFile = fileEntry;
      }
    } else {
      const json = await request.json();
      rawFields = Object.fromEntries(
        Object.entries(json ?? {}).map(([k, v]) => [k, v == null ? "" : String(v)])
      );
    }

    const parsed = requestFieldsSchema.safeParse(rawFields);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check required fields.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    let attachmentOriginalName: string | null = null;
    let attachmentStoredName: string | null = null;
    let attachmentMimeType: string | null = null;
    let attachmentSizeBytes: number | null = null;

    if (uploadedFile) {
      if (uploadedFile.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "File exceeds the 15 MB limit." },
          { status: 400 }
        );
      }

      const originalClean = path.basename(uploadedFile.name).slice(0, 200);
      const ext = path.extname(originalClean).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          { error: "Unsupported file format. Allowed: PDF, DWG, DXF, PNG, JPG." },
          { status: 400 }
        );
      }

      const storedName = `${crypto.randomUUID()}${ext}`;
      const uploadDir = path.join(process.cwd(), "storage", "uploads");
      await mkdir(uploadDir, { recursive: true });
      const buffer = Buffer.from(await uploadedFile.arrayBuffer());
      await writeFile(path.join(uploadDir, storedName), buffer);

      attachmentOriginalName = originalClean;
      attachmentStoredName = storedName;
      attachmentMimeType = uploadedFile.type || "application/octet-stream";
      attachmentSizeBytes = buffer.length;
    }

    const surfNum = d.estimatedSurfaceM2 ? Number(d.estimatedSurfaceM2) : NaN;
    const budgetNum = d.estimatedBudgetMad ? Number(d.estimatedBudgetMad) : NaN;

    const created = createQuoteRequest({
      fullName: d.fullName,
      company: d.company,
      email: d.email,
      phone: d.phone,
      serviceType: d.serviceType,
      projectLocation: d.projectLocation,
      estimatedSurfaceM2:
        Number.isFinite(surfNum) && surfNum > 0
          ? Number(surfNum.toFixed(2))
          : null,
      estimatedBudgetMad:
        Number.isFinite(budgetNum) && budgetNum > 0
          ? Number(budgetNum.toFixed(2))
          : null,
      linkedQuoteRef: d.linkedQuoteRef,
      message: d.message,
      attachmentOriginalName,
      attachmentStoredName,
      attachmentMimeType,
      attachmentSizeBytes,
      language: d.language,
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/quote-requests error:", err);
    return NextResponse.json(
      { error: "Failed to submit study request." },
      { status: 500 }
    );
  }
}
