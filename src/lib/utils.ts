import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { BpuCategory, CurrencyCode, LangCode } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Canonical base currency is Moroccan Dirham (MAD).
// Fixed realistic indicative rates for instant deterministic calculation.
export const CURRENCY_META: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; rateFromMad: number; label: string }
> = {
  MAD: { code: "MAD", symbol: "DH", rateFromMad: 1, label: "MAD (DH)" },
  EUR: { code: "EUR", symbol: "€", rateFromMad: 1 / 10.85, label: "EUR (€)" },
  USD: { code: "USD", symbol: "$", rateFromMad: 1 / 10.0, label: "USD ($)" },
};

export function convertFromMad(amountMad: number, currency: CurrencyCode): number {
  const rate = CURRENCY_META[currency]?.rateFromMad ?? 1;
  return amountMad * rate;
}

export function convertToMad(amountDisplay: number, currency: CurrencyCode): number {
  const rate = CURRENCY_META[currency]?.rateFromMad ?? 1;
  return rate === 0 ? amountDisplay : amountDisplay / rate;
}

export function formatMoney(
  amountMad: number,
  currency: CurrencyCode,
  lang: LangCode,
  decimals = 2
): string {
  const converted = convertFromMad(amountMad, currency);
  const locale = lang === "en" ? "en-US" : "fr-FR";
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number.isFinite(converted) ? converted : 0);

  if (currency === "MAD") {
    return `${formatted} ${lang === "ar" ? "درهم" : "MAD"}`;
  }
  if (currency === "EUR") {
    return `${formatted} €`;
  }
  return `$${formatted}`;
}

export function formatCompactBudget(
  amountMad: number,
  currency: CurrencyCode,
  lang: LangCode
): string {
  const converted = convertFromMad(amountMad, currency);
  const millions = converted / 1_000_000;
  const suffix = lang === "ar" ? (currency === "MAD" ? "م.درهم" : `M ${CURRENCY_META[currency].symbol}`) : `M ${currency}`;
  if (millions >= 1) {
    return `${millions.toFixed(1)} ${suffix}`;
  }
  const thousands = converted / 1_000;
  return `${thousands.toFixed(0)}k ${currency}`;
}

export function formatNumber(value: number, lang: LangCode, maxFrac = 2): string {
  const locale = lang === "en" ? "en-US" : "fr-FR";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFrac,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatDate(iso: string, lang: LangCode): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === "ar" ? "ar-MA" : lang === "en" ? "en-GB" : "fr-FR";
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(d);
}

export function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return "0 KB";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function localizeUnit(unit: string, lang: LangCode): string {
  if (lang !== "ar") {
    if (lang === "en") {
      if (unit === "forfait") return "lump sum";
      if (unit === "sac 50kg") return "bag 50kg";
      if (unit === "ml") return "lm";
      if (unit === "tonne") return "ton";
    }
    return unit;
  }
  const map: Record<string, string> = {
    "m³": "م³",
    "m²": "م²",
    ml: "م.ط",
    kg: "كغ",
    tonne: "طن",
    forfait: "جزافي",
    "sac 50kg": "كيس 50كغ",
    U: "وحدة",
  };
  return map[unit] ?? unit;
}

export const PHASE_ORDER: BpuCategory[] = [
  "terrassement",
  "gros_oeuvre",
  "second_oeuvre",
  "vrd",
  "materials",
];

export const PHASE_COLORS: Record<
  BpuCategory,
  { accent: string; badgeBg: string; badgeText: string; bar: string }
> = {
  terrassement: {
    accent: "#B45309",
    badgeBg: "bg-amber-50 border-amber-200",
    badgeText: "text-amber-800",
    bar: "bg-amber-500",
  },
  gros_oeuvre: {
    accent: "#1E293B",
    badgeBg: "bg-slate-100 border-slate-300",
    badgeText: "text-slate-800",
    bar: "bg-slate-800",
  },
  second_oeuvre: {
    accent: "#0284C7",
    badgeBg: "bg-sky-50 border-sky-200",
    badgeText: "text-sky-800",
    bar: "bg-sky-600",
  },
  vrd: {
    accent: "#059669",
    badgeBg: "bg-emerald-50 border-emerald-200",
    badgeText: "text-emerald-800",
    bar: "bg-emerald-600",
  },
  materials: {
    accent: "#475569",
    badgeBg: "bg-slate-100 border-slate-200",
    badgeText: "text-slate-700",
    bar: "bg-slate-500",
  },
};

export function generateReference(prefix: "CM" | "REQ"): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${rand}`;
}
