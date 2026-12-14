import {
  SEED_BPU_ITEMS,
  SEED_PROJECTS,
  SEED_SAMPLE_QUOTES,
} from "@/db/seed-data";
import { CURRENCY_META, generateReference } from "./utils";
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

interface StaticStoreState {
  bpuItems: BpuItemDTO[];
  projects: ProjectDTO[];
  quotes: QuoteDTO[];
  quoteRequests: QuoteRequestDTO[];
  nextBpuId: number;
  nextQuoteId: number;
  nextQuoteItemId: number;
  nextRequestId: number;
}

const globalForStatic = globalThis as typeof globalThis & {
  __citymakerStaticStore?: StaticStoreState;
};

function buildProjectsFromSeed(): ProjectDTO[] {
  let nextProjectId = 1;
  return SEED_PROJECTS.map((proj) => ({
    id: nextProjectId++,
    slug: proj.slug,
    category: proj.category as ProjectCategory,
    titleFr: proj.titleFr,
    titleAr: proj.titleAr,
    titleEn: proj.titleEn,
    summaryFr: proj.summaryFr,
    summaryAr: proj.summaryAr,
    summaryEn: proj.summaryEn,
    scopeFr: proj.scopeFr,
    scopeAr: proj.scopeAr,
    scopeEn: proj.scopeEn,
    locationFr: proj.locationFr,
    locationAr: proj.locationAr,
    locationEn: proj.locationEn,
    clientType: proj.clientType,
    surfaceM2: proj.surfaceM2,
    budgetMad: Number(proj.budgetMad),
    durationMonths: proj.durationMonths,
    completionYear: proj.completionYear,
    concreteVolumeM3: proj.concreteVolumeM3,
    steelTons: proj.steelTons,
    imageUrl: proj.imageUrl,
    featured: proj.featured,
  }));
}

function createInitialState(): StaticStoreState {
  let nextBpuId = 1;
  const bpuItems: BpuItemDTO[] = SEED_BPU_ITEMS.map((item) => ({
    id: nextBpuId++,
    code: item.code,
    category: item.category as BpuCategory,
    isEstimatorDefault: item.isEstimatorDefault,
    nameFr: item.nameFr,
    nameAr: item.nameAr,
    nameEn: item.nameEn,
    specFr: item.specFr,
    specAr: item.specAr,
    specEn: item.specEn,
    unit: item.unit,
    defaultPriceMad: Number(item.defaultPriceMad),
    defaultQty: Number(item.defaultQty),
    densityOrNorm: item.densityOrNorm ?? null,
    priceTrend: (item.priceTrend as "up" | "down" | "stable") || "stable",
    supplierNote: item.supplierNote ?? null,
    sortOrder: item.sortOrder,
  }));

  const byCode = new Map(bpuItems.map((b) => [b.code, b]));
  const projects = buildProjectsFromSeed();

  let nextQuoteId = 1;
  let nextQuoteItemId = 1;
  const baseTime = Date.UTC(2026, 2, 1, 10, 0, 0);

  const quotes: QuoteDTO[] = SEED_SAMPLE_QUOTES.map((q, qIdx) => {
    const quoteId = nextQuoteId++;
    let totalHtMad = 0;

    const items: QuoteItemDTO[] = [];
    q.lines.forEach((line, idx) => {
      const ref = byCode.get(line.code);
      if (!ref) return;
      const subtotalMad = Number((line.quantity * line.unitPriceMad).toFixed(2));
      totalHtMad = Number((totalHtMad + subtotalMad).toFixed(2));
      items.push({
        id: nextQuoteItemId++,
        quoteId,
        bpuItemId: ref.id,
        code: ref.code,
        category: ref.category,
        labelFr: ref.nameFr,
        labelAr: ref.nameAr,
        labelEn: ref.nameEn,
        unit: ref.unit,
        quantity: line.quantity,
        unitPriceMad: line.unitPriceMad,
        subtotalMad,
        sortOrder: (idx + 1) * 10,
      });
    });

    const tvaRate = Number(q.tvaRate);
    const totalTvaMad = Number(((totalHtMad * tvaRate) / 100).toFixed(2));
    const totalTtcMad = Number((totalHtMad + totalTvaMad).toFixed(2));

    return {
      id: quoteId,
      reference: q.reference,
      projectTitle: q.projectTitle,
      clientName: q.clientName,
      clientEmail: q.clientEmail ?? null,
      clientPhone: q.clientPhone ?? null,
      projectLocation: q.projectLocation ?? null,
      projectSurfaceM2: q.projectSurfaceM2 ? Number(q.projectSurfaceM2) : null,
      currency: (q.currency as CurrencyCode) || "MAD",
      exchangeRate: Number(q.exchangeRate),
      tvaRate,
      totalHtMad,
      totalTvaMad,
      totalTtcMad,
      language: (q.language as LangCode) || "fr",
      notes: q.notes ?? null,
      createdAt: new Date(baseTime + qIdx * 86_400_000).toISOString(),
      items,
    };
  });

  return {
    bpuItems,
    projects,
    quotes,
    quoteRequests: [],
    nextBpuId,
    nextQuoteId,
    nextQuoteItemId,
    nextRequestId: 1,
  };
}

function getStore(): StaticStoreState {
  if (!globalForStatic.__citymakerStaticStore) {
    globalForStatic.__citymakerStaticStore = createInitialState();
  } else {
    // Keep read-only portfolio seed data fresh across Next.js HMR reloads
    globalForStatic.__citymakerStaticStore.projects = buildProjectsFromSeed();
  }
  return globalForStatic.__citymakerStaticStore;
}

export function listBpuItems(filters?: {
  category?: string;
  q?: string;
  estimatorOnly?: boolean;
}): BpuItemDTO[] {
  const store = getStore();
  const category = filters?.category?.trim();
  const q = filters?.q?.trim().toLowerCase();
  const estimatorOnly = Boolean(filters?.estimatorOnly);

  return store.bpuItems
    .filter((item) => {
      if (category && category !== "all" && item.category !== category) {
        return false;
      }
      if (estimatorOnly && !item.isEstimatorDefault) {
        return false;
      }
      if (q) {
        const haystacks = [
          item.code,
          item.nameFr,
          item.nameAr,
          item.nameEn,
          item.specFr,
          item.specEn,
          item.densityOrNorm ?? "",
        ];
        if (!haystacks.some((h) => h.toLowerCase().includes(q))) {
          return false;
        }
      }
      return true;
    })
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}

export function createBpuItem(input: {
  code: string;
  category: BpuCategory;
  isEstimatorDefault: boolean;
  nameFr: string;
  nameAr?: string;
  nameEn?: string;
  specFr?: string;
  specAr?: string;
  specEn?: string;
  unit: string;
  defaultPriceMad: number;
  densityOrNorm?: string | null;
  priceTrend: "up" | "down" | "stable";
  supplierNote?: string | null;
}): { item?: BpuItemDTO; conflict?: boolean } {
  const store = getStore();
  const normalizedCode = input.code.toUpperCase();
  if (store.bpuItems.some((b) => b.code.toUpperCase() === normalizedCode)) {
    return { conflict: true };
  }

  const created: BpuItemDTO = {
    id: store.nextBpuId++,
    code: normalizedCode,
    category: input.category,
    isEstimatorDefault: input.isEstimatorDefault,
    nameFr: input.nameFr,
    nameAr: input.nameAr && input.nameAr.length > 0 ? input.nameAr : input.nameFr,
    nameEn: input.nameEn && input.nameEn.length > 0 ? input.nameEn : input.nameFr,
    specFr: input.specFr || input.nameFr,
    specAr:
      input.specAr && input.specAr.length > 0
        ? input.specAr
        : input.specFr || input.nameFr,
    specEn:
      input.specEn && input.specEn.length > 0
        ? input.specEn
        : input.specFr || input.nameFr,
    unit: input.unit,
    defaultPriceMad: Number(input.defaultPriceMad.toFixed(2)),
    defaultQty: 0,
    densityOrNorm: input.densityOrNorm || null,
    priceTrend: input.priceTrend,
    supplierNote: input.supplierNote || null,
    sortOrder: 500,
  };

  store.bpuItems.push(created);
  return { item: created };
}

export function updateBpuItem(
  id: number,
  patch: Partial<{
    defaultPriceMad: number;
    priceTrend: "up" | "down" | "stable";
    supplierNote: string | null;
    densityOrNorm: string | null;
    nameFr: string;
    nameAr: string;
    nameEn: string;
  }>
): BpuItemDTO | null {
  const store = getStore();
  const target = store.bpuItems.find((b) => b.id === id);
  if (!target) return null;

  if (patch.defaultPriceMad !== undefined) {
    target.defaultPriceMad = Number(patch.defaultPriceMad.toFixed(2));
  }
  if (patch.priceTrend !== undefined) target.priceTrend = patch.priceTrend;
  if (patch.supplierNote !== undefined) target.supplierNote = patch.supplierNote;
  if (patch.densityOrNorm !== undefined) {
    target.densityOrNorm = patch.densityOrNorm;
  }
  if (patch.nameFr !== undefined) target.nameFr = patch.nameFr;
  if (patch.nameAr !== undefined) target.nameAr = patch.nameAr;
  if (patch.nameEn !== undefined) target.nameEn = patch.nameEn;

  return target;
}

export function deleteBpuItem(id: number): boolean {
  const store = getStore();
  const idx = store.bpuItems.findIndex((b) => b.id === id);
  if (idx === -1) return false;
  store.bpuItems.splice(idx, 1);
  return true;
}

export function listProjects(filters?: {
  category?: string;
  featured?: boolean;
}): ProjectDTO[] {
  const store = getStore();
  const category = filters?.category?.trim();
  const featured = Boolean(filters?.featured);

  return store.projects
    .filter((proj) => {
      if (category && category !== "all" && proj.category !== category) {
        return false;
      }
      if (featured && !proj.featured) {
        return false;
      }
      return true;
    })
    .slice()
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.completionYear - a.completionYear ||
        a.id - b.id
    );
}

export function listQuotes(limit = 50): QuoteDTO[] {
  const store = getStore();
  return store.quotes
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
        b.id - a.id
    )
    .slice(0, limit);
}

export function getQuoteByIdOrRef(idOrRef: string): QuoteDTO | null {
  const store = getStore();
  const isNumeric = /^\d+$/.test(idOrRef);
  const found = isNumeric
    ? store.quotes.find((q) => q.id === Number(idOrRef))
    : store.quotes.find((q) => q.reference === idOrRef);
  return found ?? null;
}

export function createQuote(data: {
  projectTitle: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  projectLocation?: string;
  projectSurfaceM2?: number | null;
  currency: CurrencyCode;
  tvaRate: number;
  language: LangCode;
  notes?: string;
  items: Array<{
    bpuItemId?: number | null;
    code: string;
    category: BpuCategory;
    labelFr: string;
    labelAr: string;
    labelEn: string;
    unit: string;
    quantity: number;
    unitPriceMad: number;
  }>;
}): QuoteDTO {
  const store = getStore();
  const rate = CURRENCY_META[data.currency].rateFromMad;
  const quoteId = store.nextQuoteId++;

  let totalHtMad = 0;
  const items: QuoteItemDTO[] = data.items.map((line, idx) => {
    const sub = Math.round(line.quantity * line.unitPriceMad * 100) / 100;
    totalHtMad = Math.round((totalHtMad + sub) * 100) / 100;
    return {
      id: store.nextQuoteItemId++,
      quoteId,
      bpuItemId: line.bpuItemId ?? null,
      code: line.code,
      category: line.category,
      labelFr: line.labelFr,
      labelAr: line.labelAr,
      labelEn: line.labelEn,
      unit: line.unit,
      quantity: Number(line.quantity.toFixed(2)),
      unitPriceMad: Number(line.unitPriceMad.toFixed(2)),
      subtotalMad: Number(sub.toFixed(2)),
      sortOrder: (idx + 1) * 10,
    };
  });

  const totalTvaMad =
    Math.round(totalHtMad * (data.tvaRate / 100) * 100) / 100;
  const totalTtcMad = Math.round((totalHtMad + totalTvaMad) * 100) / 100;

  const created: QuoteDTO = {
    id: quoteId,
    reference: generateReference("CM"),
    projectTitle: data.projectTitle,
    clientName: data.clientName,
    clientEmail: data.clientEmail || null,
    clientPhone: data.clientPhone || null,
    projectLocation: data.projectLocation || null,
    projectSurfaceM2:
      data.projectSurfaceM2 && data.projectSurfaceM2 > 0
        ? Number(data.projectSurfaceM2.toFixed(2))
        : null,
    currency: data.currency,
    exchangeRate: Number(rate.toFixed(6)),
    tvaRate: Number(data.tvaRate.toFixed(2)),
    totalHtMad: Number(totalHtMad.toFixed(2)),
    totalTvaMad: Number(totalTvaMad.toFixed(2)),
    totalTtcMad: Number(totalTtcMad.toFixed(2)),
    language: data.language,
    notes: data.notes || null,
    createdAt: new Date().toISOString(),
    items,
  };

  store.quotes.push(created);
  return created;
}

export function deleteQuote(id: number): boolean {
  const store = getStore();
  const idx = store.quotes.findIndex((q) => q.id === id);
  if (idx === -1) return false;
  store.quotes.splice(idx, 1);
  return true;
}

export function listQuoteRequests(limit = 25): QuoteRequestDTO[] {
  const store = getStore();
  return store.quoteRequests
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
        b.id - a.id
    )
    .slice(0, limit);
}

export function createQuoteRequest(input: {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  serviceType: string;
  projectLocation?: string;
  estimatedSurfaceM2?: number | null;
  estimatedBudgetMad?: number | null;
  linkedQuoteRef?: string;
  message: string;
  attachmentOriginalName?: string | null;
  attachmentStoredName?: string | null;
  attachmentMimeType?: string | null;
  attachmentSizeBytes?: number | null;
  language: LangCode;
}): QuoteRequestDTO {
  const store = getStore();
  const created: QuoteRequestDTO = {
    id: store.nextRequestId++,
    reference: generateReference("REQ"),
    fullName: input.fullName,
    company: input.company || null,
    email: input.email,
    phone: input.phone,
    serviceType: input.serviceType,
    projectLocation: input.projectLocation || null,
    estimatedSurfaceM2: input.estimatedSurfaceM2 ?? null,
    estimatedBudgetMad: input.estimatedBudgetMad ?? null,
    linkedQuoteRef: input.linkedQuoteRef || null,
    message: input.message,
    attachmentOriginalName: input.attachmentOriginalName ?? null,
    attachmentStoredName: input.attachmentStoredName ?? null,
    attachmentMimeType: input.attachmentMimeType ?? null,
    attachmentSizeBytes: input.attachmentSizeBytes ?? null,
    language: input.language,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  store.quoteRequests.push(created);
  return created;
}

export function findAttachmentMeta(
  storedName: string
): { original: string | null; mime: string | null } | null {
  const store = getStore();
  const found = store.quoteRequests.find(
    (r) => r.attachmentStoredName === storedName
  );
  if (!found) return null;
  return {
    original: found.attachmentOriginalName,
    mime: found.attachmentMimeType,
  };
}
