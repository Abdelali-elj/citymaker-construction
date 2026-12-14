export type LangCode = "fr" | "ar" | "en";
export type CurrencyCode = "MAD" | "EUR" | "USD";
export type BpuCategory =
  | "terrassement"
  | "gros_oeuvre"
  | "second_oeuvre"
  | "vrd"
  | "materials";
export type ProjectCategory =
  | "residential"
  | "commercial"
  | "infrastructure"
  | "industrial";

export interface BpuItemDTO {
  id: number;
  code: string;
  category: BpuCategory;
  isEstimatorDefault: boolean;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  specFr: string;
  specAr: string;
  specEn: string;
  unit: string;
  defaultPriceMad: number;
  defaultQty: number;
  densityOrNorm: string | null;
  priceTrend: "up" | "down" | "stable";
  supplierNote: string | null;
  sortOrder: number;
}

export interface EstimatorLine {
  uid: string;
  bpuItemId: number | null;
  code: string;
  category: BpuCategory;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  specFr?: string;
  specAr?: string;
  specEn?: string;
  unit: string;
  quantity: number;
  unitPriceMad: number;
  defaultPriceMad: number;
  isCustom?: boolean;
}

export interface QuoteItemDTO {
  id: number;
  quoteId: number;
  bpuItemId: number | null;
  code: string;
  category: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  unit: string;
  quantity: number;
  unitPriceMad: number;
  subtotalMad: number;
  sortOrder: number;
}

export interface QuoteDTO {
  id: number;
  reference: string;
  projectTitle: string;
  clientName: string;
  clientEmail: string | null;
  clientPhone: string | null;
  projectLocation: string | null;
  projectSurfaceM2: number | null;
  currency: CurrencyCode;
  exchangeRate: number;
  tvaRate: number;
  totalHtMad: number;
  totalTvaMad: number;
  totalTtcMad: number;
  language: LangCode;
  notes: string | null;
  createdAt: string;
  items?: QuoteItemDTO[];
}

export interface ProjectDTO {
  id: number;
  slug: string;
  category: ProjectCategory;
  titleFr: string;
  titleAr: string;
  titleEn: string;
  summaryFr: string;
  summaryAr: string;
  summaryEn: string;
  scopeFr: string;
  scopeAr: string;
  scopeEn: string;
  locationFr: string;
  locationAr: string;
  locationEn: string;
  clientType: string;
  surfaceM2: number;
  budgetMad: number;
  durationMonths: number;
  completionYear: number;
  concreteVolumeM3: number;
  steelTons: number;
  imageUrl: string;
  featured: boolean;
}

export interface QuoteRequestDTO {
  id: number;
  reference: string;
  fullName: string;
  company: string | null;
  email: string;
  phone: string;
  serviceType: string;
  projectLocation: string | null;
  estimatedSurfaceM2: number | null;
  estimatedBudgetMad: number | null;
  linkedQuoteRef: string | null;
  message: string;
  attachmentOriginalName: string | null;
  attachmentStoredName: string | null;
  attachmentMimeType: string | null;
  attachmentSizeBytes: number | null;
  language: LangCode;
  status: string;
  createdAt: string;
}
