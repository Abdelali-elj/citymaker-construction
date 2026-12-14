import {
  pgTable,
  serial,
  varchar,
  text,
  numeric,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const bpuItems = pgTable("bpu_items", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 32 }).notNull().unique(),
  category: varchar("category", { length: 32 }).notNull(), // terrasement | gros_oeuvre | second_oeuvre | vrd | materials
  isEstimatorDefault: boolean("is_estimator_default").notNull().default(true),
  nameFr: varchar("name_fr", { length: 200 }).notNull(),
  nameAr: varchar("name_ar", { length: 200 }).notNull(),
  nameEn: varchar("name_en", { length: 200 }).notNull(),
  specFr: text("spec_fr").notNull(),
  specAr: text("spec_ar").notNull(),
  specEn: text("spec_en").notNull(),
  unit: varchar("unit", { length: 24 }).notNull(),
  defaultPriceMad: numeric("default_price_mad", { precision: 12, scale: 2 }).notNull(),
  defaultQty: numeric("default_qty", { precision: 12, scale: 2 }).notNull().default("0"),
  densityOrNorm: varchar("density_or_norm", { length: 120 }),
  priceTrend: varchar("price_trend", { length: 16 }).notNull().default("stable"), // up | down | stable
  supplierNote: varchar("supplier_note", { length: 160 }),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 40 }).notNull().unique(),
  projectTitle: varchar("project_title", { length: 200 }).notNull(),
  clientName: varchar("client_name", { length: 160 }).notNull(),
  clientEmail: varchar("client_email", { length: 160 }),
  clientPhone: varchar("client_phone", { length: 60 }),
  projectLocation: varchar("project_location", { length: 160 }),
  projectSurfaceM2: numeric("project_surface_m2", { precision: 12, scale: 2 }),
  currency: varchar("currency", { length: 8 }).notNull().default("MAD"), // MAD | EUR | USD
  exchangeRate: numeric("exchange_rate", { precision: 12, scale: 6 }).notNull().default("1"),
  tvaRate: numeric("tva_rate", { precision: 5, scale: 2 }).notNull().default("20.00"),
  totalHtMad: numeric("total_ht_mad", { precision: 14, scale: 2 }).notNull(),
  totalTvaMad: numeric("total_tva_mad", { precision: 14, scale: 2 }).notNull(),
  totalTtcMad: numeric("total_ttc_mad", { precision: 14, scale: 2 }).notNull(),
  language: varchar("language", { length: 4 }).notNull().default("fr"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const quoteItems = pgTable("quote_items", {
  id: serial("id").primaryKey(),
  quoteId: integer("quote_id")
    .notNull()
    .references(() => quotes.id, { onDelete: "cascade" }),
  bpuItemId: integer("bpu_item_id").references(() => bpuItems.id, {
    onDelete: "set null",
  }),
  code: varchar("code", { length: 32 }).notNull(),
  category: varchar("category", { length: 32 }).notNull(),
  labelFr: varchar("label_fr", { length: 200 }).notNull(),
  labelAr: varchar("label_ar", { length: 200 }).notNull(),
  labelEn: varchar("label_en", { length: 200 }).notNull(),
  unit: varchar("unit", { length: 24 }).notNull(),
  quantity: numeric("quantity", { precision: 12, scale: 2 }).notNull(),
  unitPriceMad: numeric("unit_price_mad", { precision: 12, scale: 2 }).notNull(),
  subtotalMad: numeric("subtotal_mad", { precision: 14, scale: 2 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  category: varchar("category", { length: 32 }).notNull(), // residential | commercial | infrastructure | industrial
  titleFr: varchar("title_fr", { length: 200 }).notNull(),
  titleAr: varchar("title_ar", { length: 200 }).notNull(),
  titleEn: varchar("title_en", { length: 200 }).notNull(),
  summaryFr: text("summary_fr").notNull(),
  summaryAr: text("summary_ar").notNull(),
  summaryEn: text("summary_en").notNull(),
  scopeFr: text("scope_fr").notNull(),
  scopeAr: text("scope_ar").notNull(),
  scopeEn: text("scope_en").notNull(),
  locationFr: varchar("location_fr", { length: 160 }).notNull(),
  locationAr: varchar("location_ar", { length: 160 }).notNull(),
  locationEn: varchar("location_en", { length: 160 }).notNull(),
  clientType: varchar("client_type", { length: 120 }).notNull(),
  surfaceM2: integer("surface_m2").notNull(),
  budgetMad: numeric("budget_mad", { precision: 14, scale: 2 }).notNull(),
  durationMonths: integer("duration_months").notNull(),
  completionYear: integer("completion_year").notNull(),
  concreteVolumeM3: integer("concrete_volume_m3").notNull().default(0),
  steelTons: integer("steel_tons").notNull().default(0),
  imageUrl: varchar("image_url", { length: 300 }).notNull(),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const quoteRequests = pgTable("quote_requests", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 40 }).notNull().unique(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  company: varchar("company", { length: 160 }),
  email: varchar("email", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  serviceType: varchar("service_type", { length: 60 }).notNull(),
  projectLocation: varchar("project_location", { length: 160 }),
  estimatedSurfaceM2: numeric("estimated_surface_m2", { precision: 12, scale: 2 }),
  estimatedBudgetMad: numeric("estimated_budget_mad", { precision: 14, scale: 2 }),
  linkedQuoteRef: varchar("linked_quote_ref", { length: 40 }),
  message: text("message").notNull(),
  attachmentOriginalName: varchar("attachment_original_name", { length: 255 }),
  attachmentStoredName: varchar("attachment_stored_name", { length: 255 }),
  attachmentMimeType: varchar("attachment_mime_type", { length: 120 }),
  attachmentSizeBytes: integer("attachment_size_bytes"),
  language: varchar("language", { length: 4 }).notNull().default("fr"),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type BpuItemRow = typeof bpuItems.$inferSelect;
export type QuoteRow = typeof quotes.$inferSelect;
export type QuoteItemRow = typeof quoteItems.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
export type QuoteRequestRow = typeof quoteRequests.$inferSelect;
