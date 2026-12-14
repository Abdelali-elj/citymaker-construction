import type {
  BpuItemRow,
  ProjectRow,
  QuoteItemRow,
  QuoteRequestRow,
  QuoteRow,
} from "@/db/schema";
import type {
  BpuCategory,
  BpuItemDTO,
  CurrencyCode,
  LangCode,
  ProjectCategory,
  ProjectDTO,
  QuoteDTO,
  QuoteItemDTO,
  QuoteRequestDTO,
} from "./types";

export function serializeBpuItem(row: BpuItemRow): BpuItemDTO {
  return {
    id: row.id,
    code: row.code,
    category: row.category as BpuCategory,
    isEstimatorDefault: row.isEstimatorDefault,
    nameFr: row.nameFr,
    nameAr: row.nameAr,
    nameEn: row.nameEn,
    specFr: row.specFr,
    specAr: row.specAr,
    specEn: row.specEn,
    unit: row.unit,
    defaultPriceMad: Number(row.defaultPriceMad),
    defaultQty: Number(row.defaultQty),
    densityOrNorm: row.densityOrNorm,
    priceTrend: (row.priceTrend as "up" | "down" | "stable") || "stable",
    supplierNote: row.supplierNote,
    sortOrder: row.sortOrder,
  };
}

export function serializeQuoteItem(row: QuoteItemRow): QuoteItemDTO {
  return {
    id: row.id,
    quoteId: row.quoteId,
    bpuItemId: row.bpuItemId,
    code: row.code,
    category: row.category,
    labelFr: row.labelFr,
    labelAr: row.labelAr,
    labelEn: row.labelEn,
    unit: row.unit,
    quantity: Number(row.quantity),
    unitPriceMad: Number(row.unitPriceMad),
    subtotalMad: Number(row.subtotalMad),
    sortOrder: row.sortOrder,
  };
}

export function serializeQuote(row: QuoteRow, items?: QuoteItemRow[]): QuoteDTO {
  return {
    id: row.id,
    reference: row.reference,
    projectTitle: row.projectTitle,
    clientName: row.clientName,
    clientEmail: row.clientEmail,
    clientPhone: row.clientPhone,
    projectLocation: row.projectLocation,
    projectSurfaceM2:
      row.projectSurfaceM2 !== null ? Number(row.projectSurfaceM2) : null,
    currency: (row.currency as CurrencyCode) || "MAD",
    exchangeRate: Number(row.exchangeRate),
    tvaRate: Number(row.tvaRate),
    totalHtMad: Number(row.totalHtMad),
    totalTvaMad: Number(row.totalTvaMad),
    totalTtcMad: Number(row.totalTtcMad),
    language: (row.language as LangCode) || "fr",
    notes: row.notes,
    createdAt: row.createdAt.toISOString(),
    items: items ? items.map(serializeQuoteItem) : undefined,
  };
}

export function serializeProject(row: ProjectRow): ProjectDTO {
  return {
    id: row.id,
    slug: row.slug,
    category: row.category as ProjectCategory,
    titleFr: row.titleFr,
    titleAr: row.titleAr,
    titleEn: row.titleEn,
    summaryFr: row.summaryFr,
    summaryAr: row.summaryAr,
    summaryEn: row.summaryEn,
    scopeFr: row.scopeFr,
    scopeAr: row.scopeAr,
    scopeEn: row.scopeEn,
    locationFr: row.locationFr,
    locationAr: row.locationAr,
    locationEn: row.locationEn,
    clientType: row.clientType,
    surfaceM2: row.surfaceM2,
    budgetMad: Number(row.budgetMad),
    durationMonths: row.durationMonths,
    completionYear: row.completionYear,
    concreteVolumeM3: row.concreteVolumeM3,
    steelTons: row.steelTons,
    imageUrl: row.imageUrl,
    featured: row.featured,
  };
}

export function serializeQuoteRequest(row: QuoteRequestRow): QuoteRequestDTO {
  return {
    id: row.id,
    reference: row.reference,
    fullName: row.fullName,
    company: row.company,
    email: row.email,
    phone: row.phone,
    serviceType: row.serviceType,
    projectLocation: row.projectLocation,
    estimatedSurfaceM2:
      row.estimatedSurfaceM2 !== null ? Number(row.estimatedSurfaceM2) : null,
    estimatedBudgetMad:
      row.estimatedBudgetMad !== null ? Number(row.estimatedBudgetMad) : null,
    linkedQuoteRef: row.linkedQuoteRef,
    message: row.message,
    attachmentOriginalName: row.attachmentOriginalName,
    attachmentStoredName: row.attachmentStoredName,
    attachmentMimeType: row.attachmentMimeType,
    attachmentSizeBytes: row.attachmentSizeBytes,
    language: (row.language as LangCode) || "fr",
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  };
}
