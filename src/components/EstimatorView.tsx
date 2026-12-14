"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "./AppProvider";
import { pickLangText } from "@/lib/i18n";
import type {
  BpuCategory,
  BpuItemDTO,
  CurrencyCode,
  EstimatorLine,
  QuoteDTO,
} from "@/lib/types";
import {
  cn,
  convertFromMad,
  convertToMad,
  formatDate,
  formatMoney,
  formatNumber,
  localizeUnit,
  PHASE_COLORS,
  PHASE_ORDER,
} from "@/lib/utils";
import { PrintableQuoteSheet } from "./PrintableQuoteSheet";
import {
  ArrowLeftRight,
  Building2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileUp,
  History,
  Layers,
  Package,
  PaintBucket,
  Plus,
  Printer,
  RotateCcw,
  Route,
  Save,
  Search,
  Shovel,
  Trash2,
  X,
} from "lucide-react";

interface EstimatorViewProps {
  initialBpuItems: BpuItemDTO[];
  initialQuotes: QuoteDTO[];
}

function buildDefaultLines(bpuItems: BpuItemDTO[]): EstimatorLine[] {
  return bpuItems
    .filter((item) => item.isEstimatorDefault)
    .map((item) => ({
      uid: `bpu-${item.id}`,
      bpuItemId: item.id,
      code: item.code,
      category: item.category,
      labelFr: item.nameFr,
      labelAr: item.nameAr,
      labelEn: item.nameEn,
      specFr: item.specFr,
      specAr: item.specAr,
      specEn: item.specEn,
      unit: item.unit,
      quantity: item.defaultQty,
      unitPriceMad: item.defaultPriceMad,
      defaultPriceMad: item.defaultPriceMad,
      isCustom: false,
    }));
}

const PRESET_MAPS: Record<"villa" | "building" | "vrd", { surface: number; qtys: Record<string, number> }> = {
  villa: {
    surface: 320,
    qtys: {
      "TF-01": 180,
      "TF-02": 18,
      "TF-03": 45,
      "TF-04": 0,
      "TF-05": 160,
      "GO-01": 120,
      "GO-02": 11000,
      "GO-03": 0,
      "GO-04": 420,
      "GO-05": 260,
      "GO-06": 150,
      "SO-01": 650,
      "SO-02": 290,
      "SO-03": 700,
      "SO-04": 280,
      "SO-05": 1,
      "SO-06": 38,
      "VRD-01": 110,
      "VRD-02": 60,
      "VRD-03": 180,
      "VRD-04": 80,
      "VRD-05": 3,
    },
  },
  building: {
    surface: 1400,
    qtys: {
      "TF-01": 850,
      "TF-02": 58,
      "TF-03": 185,
      "TF-04": 140,
      "TF-05": 380,
      "GO-01": 540,
      "GO-02": 0,
      "GO-03": 58,
      "GO-04": 1650,
      "GO-05": 1150,
      "GO-06": 340,
      "SO-01": 2800,
      "SO-02": 1240,
      "SO-03": 3100,
      "SO-04": 1400,
      "SO-05": 4,
      "SO-06": 185,
      "VRD-01": 240,
      "VRD-02": 120,
      "VRD-03": 420,
      "VRD-04": 150,
      "VRD-05": 6,
    },
  },
  vrd: {
    surface: 2500,
    qtys: {
      "TF-01": 1100,
      "TF-02": 25,
      "TF-03": 0,
      "TF-04": 180,
      "TF-05": 0,
      "GO-01": 0,
      "GO-02": 0,
      "GO-03": 0,
      "GO-04": 0,
      "GO-05": 0,
      "GO-06": 0,
      "SO-01": 0,
      "SO-02": 0,
      "SO-03": 0,
      "SO-04": 0,
      "SO-05": 0,
      "SO-06": 0,
      "VRD-01": 950,
      "VRD-02": 420,
      "VRD-03": 2500,
      "VRD-04": 680,
      "VRD-05": 18,
    },
  },
};

const PHASE_ICONS: Record<BpuCategory, React.ComponentType<{ className?: string }>> = {
  terrassement: Shovel,
  gros_oeuvre: Building2,
  second_oeuvre: PaintBucket,
  vrd: Route,
  materials: Package,
};

export function EstimatorView({
  initialBpuItems,
  initialQuotes,
}: EstimatorViewProps) {
  const searchParams = useSearchParams();
  const {
    lang,
    t,
    currency,
    setCurrency,
    consumeQueuedBpuItems,
    queuedBpuItems,
    notify,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"calculator" | "saved">("calculator");
  const [lines, setLines] = useState<EstimatorLine[]>(() => {
    const baseLines = buildDefaultLines(initialBpuItems);
    const presetParam = searchParams.get("preset");
    const surfaceParam = searchParams.get("surface");
    if (
      presetParam === "villa" ||
      presetParam === "building" ||
      presetParam === "vrd"
    ) {
      const preset = PRESET_MAPS[presetParam];
      const targetSurface = surfaceParam ? Number(surfaceParam) : preset.surface;
      const scale =
        Number.isFinite(targetSurface) && targetSurface > 0
          ? targetSurface / preset.surface
          : 1;
      return baseLines.map((l) => {
        const base = preset.qtys[l.code];
        if (base === undefined) return l;
        return {
          ...l,
          quantity:
            l.unit === "forfait" || l.unit === "U"
              ? Math.max(base > 0 ? 1 : 0, Math.round(base * scale))
              : Math.round(base * scale * 10) / 10,
        };
      });
    }
    return baseLines;
  });
  const [savedQuotes, setSavedQuotes] = useState<QuoteDTO[]>(initialQuotes);

  // Project metadata
  const [projectTitle, setProjectTitle] = useState(
    "Construction Villa Moderne R+1"
  );
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [projectLocation, setProjectLocation] = useState("Casablanca");
  const [projectSurface, setProjectSurface] = useState<string>(() => {
    const surf = searchParams.get("surface");
    if (surf && Number(surf) > 0) return String(Math.round(Number(surf)));
    const presetParam = searchParams.get("preset");
    if (
      presetParam === "villa" ||
      presetParam === "building" ||
      presetParam === "vrd"
    ) {
      return String(PRESET_MAPS[presetParam].surface);
    }
    return "320";
  });
  const [notes, setNotes] = useState("");
  const [tvaRate, setTvaRate] = useState<number>(20);
  const [lastSavedQuote, setLastSavedQuote] = useState<QuoteDTO | null>(null);
  const [saving, setSaving] = useState(false);

  // UI filtering & accordions
  const [phaseFilter, setPhaseFilter] = useState<BpuCategory | "all">(() => {
    const phaseParam = searchParams.get("phase") as BpuCategory | null;
    return phaseParam && PHASE_ORDER.includes(phaseParam) ? phaseParam : "all";
  });
  const [onlyActive, setOnlyActive] = useState(false);
  const [openPhases, setOpenPhases] = useState<Record<BpuCategory, boolean>>({
    terrassement: true,
    gros_oeuvre: true,
    second_oeuvre: true,
    vrd: true,
    materials: true,
  });

  // Modals
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customLabel, setCustomLabel] = useState("");
  const [customCategory, setCustomCategory] = useState<BpuCategory>("gros_oeuvre");
  const [customUnit, setCustomUnit] = useState("m²");
  const [customQty, setCustomQty] = useState("10");
  const [customPriceDisplay, setCustomPriceDisplay] = useState("250");

  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [catalogQuery, setCatalogQuery] = useState("");

  // Consume any BPU items queued from /catalog or home preview
  useEffect(() => {
    if (queuedBpuItems.length === 0) return;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const items = consumeQueuedBpuItems();
      if (items.length === 0) return;
      setLines((prev) => {
        const next = [...prev];
        for (const item of items) {
          const existingIdx = next.findIndex((x) => x.code === item.code);
          if (existingIdx >= 0) {
            next[existingIdx] = {
              ...next[existingIdx],
              quantity:
                next[existingIdx].quantity > 0
                  ? next[existingIdx].quantity
                  : 10,
            };
          } else {
            next.push({
              uid: `bpu-${item.id}-${Date.now()}`,
              bpuItemId: item.id,
              code: item.code,
              category: item.category,
              labelFr: item.nameFr,
              labelAr: item.nameAr,
              labelEn: item.nameEn,
              specFr: item.specFr,
              specAr: item.specAr,
              specEn: item.specEn,
              unit: item.unit,
              quantity: 10,
              unitPriceMad: item.defaultPriceMad,
              defaultPriceMad: item.defaultPriceMad,
              isCustom: true,
            });
          }
        }
        return next;
      });
      setOpenPhases((prev) => ({ ...prev, materials: true }));
      notify(`${items.length} ${t.estimator.addedLineToast}`, "info");
    });
    return () => {
      active = false;
    };
  }, [queuedBpuItems, consumeQueuedBpuItems, notify, t.estimator.addedLineToast]);

  // Apply quick preset
  const applyPreset = (presetKey: "villa" | "building" | "vrd" | "zero") => {
    setLastSavedQuote(null);
    if (presetKey === "zero") {
      setLines((prev) => prev.map((l) => ({ ...l, quantity: 0 })));
      setProjectSurface("");
      return;
    }
    const preset = PRESET_MAPS[presetKey];
    setProjectSurface(String(preset.surface));
    setProjectTitle(
      presetKey === "villa"
        ? lang === "ar"
          ? "بناء فيلا عصرية R+1 (320 م²)"
          : lang === "en"
          ? "Modern R+1 Villa (320 m²)"
          : "Construction Villa Moderne R+1 (320 m²)"
        : presetKey === "building"
        ? lang === "ar"
          ? "عمارة سكنية وتجارية R+4 (1,400 م²)"
          : lang === "en"
          ? "Residential Building R+4 (1,400 m²)"
          : "Immeuble Résidentiel R+4 (1 400 m²)"
        : lang === "ar"
        ? "تهيئة الطرق والشبكات VRD (2,500 م²)"
        : lang === "en"
        ? "VRD Road & Utilities Package (2,500 m²)"
        : "Aménagement Voirie & VRD (2 500 m²)"
    );
    setLines((prev) =>
      prev.map((l) => ({
        ...l,
        quantity: preset.qtys[l.code] ?? 0,
      }))
    );
    setPhaseFilter("all");
    setOnlyActive(false);
  };

  // Calculations (instantaneous in canonical MAD)
  const { phaseSubtotals, totalHtMad, totalTvaMad, totalTtcMad, activeCount } =
    useMemo(() => {
      const subs: Record<BpuCategory, number> = {
        terrassement: 0,
        gros_oeuvre: 0,
        second_oeuvre: 0,
        vrd: 0,
        materials: 0,
      };
      let ht = 0;
      let count = 0;
      for (const l of lines) {
        const q = Number.isFinite(l.quantity) && l.quantity > 0 ? l.quantity : 0;
        const p =
          Number.isFinite(l.unitPriceMad) && l.unitPriceMad >= 0
            ? l.unitPriceMad
            : 0;
        const rowSub = q * p;
        if (q > 0) count += 1;
        subs[l.category] = (subs[l.category] ?? 0) + rowSub;
        ht += rowSub;
      }
      const tva = ht * (tvaRate / 100);
      return {
        phaseSubtotals: subs,
        totalHtMad: ht,
        totalTvaMad: tva,
        totalTtcMad: ht + tva,
        activeCount: count,
      };
    }, [lines, tvaRate]);

  const surfaceNum = Number(projectSurface);
  const costPerM2Mad =
    Number.isFinite(surfaceNum) && surfaceNum > 0 && totalTtcMad > 0
      ? totalTtcMad / surfaceNum
      : null;

  // Row updaters
  const updateQty = (uid: string, raw: string) => {
    const val = raw === "" ? 0 : Math.max(0, Number(raw));
    setLines((prev) =>
      prev.map((l) =>
        l.uid === uid ? { ...l, quantity: Number.isFinite(val) ? val : 0 } : l
      )
    );
  };

  const updatePriceInCurrentCurrency = (uid: string, raw: string) => {
    const displayVal = raw === "" ? 0 : Math.max(0, Number(raw));
    const madVal = convertToMad(
      Number.isFinite(displayVal) ? displayVal : 0,
      currency
    );
    setLines((prev) =>
      prev.map((l) => (l.uid === uid ? { ...l, unitPriceMad: madVal } : l))
    );
  };

  const resetRowPrice = (uid: string) => {
    setLines((prev) =>
      prev.map((l) =>
        l.uid === uid ? { ...l, unitPriceMad: l.defaultPriceMad } : l
      )
    );
  };

  const resetAllPrices = () => {
    setLines((prev) =>
      prev.map((l) => ({ ...l, unitPriceMad: l.defaultPriceMad }))
    );
    notify(
      lang === "ar"
        ? "تمت استعادة الأسعار الافتراضية"
        : lang === "en"
        ? "Default BPU prices restored"
        : "Prix unitaires BPU rétablis",
      "info"
    );
  };

  // Toggle kg <-> tonne cleanly for steel rebar lines
  const toggleKgTonne = (uid: string) => {
    setLines((prev) =>
      prev.map((l) => {
        if (l.uid !== uid) return l;
        if (l.unit === "kg") {
          return {
            ...l,
            unit: "tonne",
            quantity: Number((l.quantity / 1000).toFixed(3)),
            unitPriceMad: Number((l.unitPriceMad * 1000).toFixed(2)),
            defaultPriceMad: Number((l.defaultPriceMad * 1000).toFixed(2)),
          };
        }
        if (l.unit === "tonne") {
          return {
            ...l,
            unit: "kg",
            quantity: Math.round(l.quantity * 1000),
            unitPriceMad: Number((l.unitPriceMad / 1000).toFixed(2)),
            defaultPriceMad: Number((l.defaultPriceMad / 1000).toFixed(2)),
          };
        }
        return l;
      })
    );
  };

  const removeLine = (uid: string) => {
    setLines((prev) => prev.filter((l) => l.uid !== uid));
  };

  // Add custom line item
  const handleAddCustomLine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLabel.trim()) return;
    const qty = Math.max(0, Number(customQty) || 0);
    const priceMad = convertToMad(
      Math.max(0, Number(customPriceDisplay) || 0),
      currency
    );
    const customNum = lines.filter((l) => l.isCustom).length + 1;
    const newLine: EstimatorLine = {
      uid: `custom-${Date.now()}`,
      bpuItemId: null,
      code: `PRS-${String(customNum).padStart(2, "0")}`,
      category: customCategory,
      labelFr: customLabel.trim(),
      labelAr: customLabel.trim(),
      labelEn: customLabel.trim(),
      unit: customUnit,
      quantity: qty,
      unitPriceMad: priceMad,
      defaultPriceMad: priceMad,
      isCustom: true,
    };
    setLines((prev) => [...prev, newLine]);
    setOpenPhases((prev) => ({ ...prev, [customCategory]: true }));
    setCustomLabel("");
    setCustomQty("10");
    setCustomPriceDisplay("250");
    setShowCustomModal(false);
    notify(t.estimator.addedLineToast, "success");
  };

  // Import from BPU Catalog picker
  const handleImportFromCatalog = (item: BpuItemDTO) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.code === item.code);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          quantity: copy[idx].quantity > 0 ? copy[idx].quantity + 10 : 10,
        };
        return copy;
      }
      return [
        ...prev,
        {
          uid: `bpu-${item.id}-${Date.now()}`,
          bpuItemId: item.id,
          code: item.code,
          category: item.category,
          labelFr: item.nameFr,
          labelAr: item.nameAr,
          labelEn: item.nameEn,
          specFr: item.specFr,
          specAr: item.specAr,
          specEn: item.specEn,
          unit: item.unit,
          quantity: 10,
          unitPriceMad: item.defaultPriceMad,
          defaultPriceMad: item.defaultPriceMad,
          isCustom: true,
        },
      ];
    });
    setOpenPhases((prev) => ({ ...prev, [item.category]: true }));
    notify(
      `${t.estimator.addedLineToast}: ${pickLangText(
        lang,
        item.nameFr,
        item.nameAr,
        item.nameEn
      )}`,
      "success"
    );
  };

  // Persist quote to PostgreSQL
  const handleSaveQuote = async () => {
    const activeLines = lines.filter((l) => l.quantity > 0);
    if (activeLines.length === 0) {
      notify(t.estimator.validationNoItems, "error");
      return;
    }
    const cleanTitle = projectTitle.trim();
    const cleanClient = clientName.trim() || (lang === "ar" ? "عميل CityMaker" : "Client CityMaker");
    if (cleanTitle.length < 2) {
      notify(t.estimator.validationMissingFields, "error");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectTitle: cleanTitle,
          clientName: cleanClient,
          clientEmail: clientEmail.trim(),
          clientPhone: clientPhone.trim(),
          projectLocation: projectLocation.trim(),
          projectSurfaceM2:
            Number.isFinite(surfaceNum) && surfaceNum > 0 ? surfaceNum : null,
          currency,
          tvaRate,
          language: lang,
          notes: notes.trim(),
          items: activeLines.map((l) => ({
            bpuItemId: l.bpuItemId,
            code: l.code,
            category: l.category,
            labelFr: l.labelFr,
            labelAr: l.labelAr,
            labelEn: l.labelEn,
            unit: l.unit,
            quantity: l.quantity,
            unitPriceMad: Number(l.unitPriceMad.toFixed(2)),
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || t.estimator.saveErrorToast);
      }
      const created: QuoteDTO = json.quote;
      setLastSavedQuote(created);
      setClientName(cleanClient);
      setSavedQuotes((prev) => [created, ...prev]);
      notify(`${t.estimator.savedToast} ${created.reference}`, "success");
    } catch (err) {
      notify(
        err instanceof Error ? err.message : t.estimator.saveErrorToast,
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Load saved quote into estimator
  const handleLoadQuote = (q: QuoteDTO) => {
    setProjectTitle(q.projectTitle);
    setClientName(q.clientName);
    setClientEmail(q.clientEmail ?? "");
    setClientPhone(q.clientPhone ?? "");
    setProjectLocation(q.projectLocation ?? "");
    setProjectSurface(q.projectSurfaceM2 ? String(q.projectSurfaceM2) : "");
    setNotes(q.notes ?? "");
    setTvaRate(q.tvaRate);
    setCurrency(q.currency);
    setLastSavedQuote(q);

    const defaults = buildDefaultLines(initialBpuItems).map((l) => ({
      ...l,
      quantity: 0,
    }));

    const items = q.items ?? [];
    for (const qi of items) {
      const matchIdx = defaults.findIndex((d) => d.code === qi.code);
      if (matchIdx >= 0) {
        defaults[matchIdx] = {
          ...defaults[matchIdx],
          unit: qi.unit,
          quantity: qi.quantity,
          unitPriceMad: qi.unitPriceMad,
        };
      } else {
        defaults.push({
          uid: `loaded-${qi.id}`,
          bpuItemId: qi.bpuItemId,
          code: qi.code,
          category: (PHASE_ORDER.includes(qi.category as BpuCategory)
            ? qi.category
            : "materials") as BpuCategory,
          labelFr: qi.labelFr,
          labelAr: qi.labelAr,
          labelEn: qi.labelEn,
          unit: qi.unit,
          quantity: qi.quantity,
          unitPriceMad: qi.unitPriceMad,
          defaultPriceMad: qi.unitPriceMad,
          isCustom: true,
        });
      }
    }
    setLines(defaults);
    setActiveTab("calculator");
    setPhaseFilter("all");
    notify(`${q.reference} — ${t.estimator.calculatorTab}`, "info");
  };

  // Delete saved quote
  const handleDeleteQuote = async (id: number) => {
    try {
      const res = await fetch(`/api/quotes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setSavedQuotes((prev) => prev.filter((q) => q.id !== id));
      if (lastSavedQuote?.id === id) setLastSavedQuote(null);
      notify(
        lang === "ar"
          ? "تم حذف عرض السعر"
          : lang === "en"
          ? "Quote deleted"
          : "Devis supprimé",
        "info"
      );
    } catch {
      notify("Error deleting quote", "error");
    }
  };

  // Export clean UTF-8 BOM CSV for Excel
  const handleExportCsv = () => {
    const activeLines = lines.filter((l) => l.quantity > 0);
    if (activeLines.length === 0) {
      notify(t.estimator.validationNoItems, "error");
      return;
    }
    const headers = [
      t.estimator.colCode,
      "Phase",
      t.estimator.colDesignation,
      t.estimator.colUnit,
      t.estimator.colQty,
      `${t.estimator.colUnitPrice} (${currency})`,
      `${t.estimator.colSubtotal} (${currency})`,
    ];
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = activeLines.map((l) => {
      const unitDisp = convertFromMad(l.unitPriceMad, currency);
      const subDisp = convertFromMad(l.quantity * l.unitPriceMad, currency);
      return [
        escapeCsv(l.code),
        escapeCsv(t.categories[l.category]?.short ?? l.category),
        escapeCsv(pickLangText(lang, l.labelFr, l.labelAr, l.labelEn)),
        escapeCsv(localizeUnit(l.unit, lang)),
        l.quantity.toFixed(2),
        unitDisp.toFixed(2),
        subDisp.toFixed(2),
      ].join(";");
    });

    rows.push("");
    rows.push(
      `;;;;;${escapeCsv(t.estimator.summaryTotalHt)};${convertFromMad(
        totalHtMad,
        currency
      ).toFixed(2)}`
    );
    rows.push(
      `;;;;;${escapeCsv(`${t.estimator.summaryTva} (${tvaRate}%)`)};${convertFromMad(
        totalTvaMad,
        currency
      ).toFixed(2)}`
    );
    rows.push(
      `;;;;;${escapeCsv(t.estimator.summaryTotalTtc)};${convertFromMad(
        totalTtcMad,
        currency
      ).toFixed(2)}`
    );

    const csvContent = "\uFEFF" + [headers.map(escapeCsv).join(";"), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CityMaker-Devis-${lastSavedQuote?.reference ?? "BQE"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Print / Export PDF
  const handlePrint = () => {
    const activeLines = lines.filter((l) => l.quantity > 0);
    if (activeLines.length === 0) {
      notify(t.estimator.validationNoItems, "error");
      return;
    }
    window.print();
  };

  const visiblePhases = PHASE_ORDER.filter((phase) => {
    if (phaseFilter !== "all" && phaseFilter !== phase) return false;
    const phaseLines = lines.filter((l) => l.category === phase);
    if (phase === "materials" && phaseLines.length === 0) return false;
    if (onlyActive && phaseLines.every((l) => l.quantity <= 0)) return false;
    return true;
  });

  const filteredCatalogPicker = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    if (!q) return initialBpuItems;
    return initialBpuItems.filter(
      (i) =>
        i.code.toLowerCase().includes(q) ||
        i.nameFr.toLowerCase().includes(q) ||
        i.nameAr.toLowerCase().includes(q) ||
        i.nameEn.toLowerCase().includes(q) ||
        (i.densityOrNorm ?? "").toLowerCase().includes(q)
    );
  }, [initialBpuItems, catalogQuery]);

  const contactStudyHref = `/contact?service=devis_global${
    lastSavedQuote ? `&quoteRef=${encodeURIComponent(lastSavedQuote.reference)}` : ""
  }${projectSurface ? `&surface=${encodeURIComponent(projectSurface)}` : ""}${
    totalTtcMad > 0 ? `&budget=${Math.round(totalTtcMad)}` : ""
  }`;

  return (
    <>
      {/* SCREEN UI (hidden during printing) */}
      <div className="no-print min-h-screen bg-[#F8FAFC] pb-16">
        {/* Page Header Banner */}
        <section className="bg-[#1E293B] text-white border-b border-slate-700 blueprint-grid-dark">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                  <Calculator className="w-4 h-4" />
                  <span>{t.estimator.eyebrow}</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  {t.estimator.title}
                </h1>
                <p className="text-slate-300 mt-2 text-sm sm:text-base">
                  {t.estimator.subtitle}
                </p>
              </div>

              {/* Mode Switch Tabs */}
              <div className="inline-flex rounded-lg bg-slate-900/90 p-1 border border-slate-700 self-start lg:self-end shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("calculator")}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer",
                    activeTab === "calculator"
                      ? "bg-[#F59E0B] text-[#0F172A]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{t.estimator.calculatorTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("saved")}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer",
                    activeTab === "saved"
                      ? "bg-[#0284C7] text-white"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <History className="w-4 h-4" />
                  <span>{t.estimator.savedQuotesTab}</span>
                  <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-800/80 text-amber-300 tabular-nums">
                    {savedQuotes.length}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-6">
          {activeTab === "saved" ? (
            /* SAVED QUOTES HISTORY TABLE */
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <h2 className="text-base sm:text-lg font-bold text-[#1E293B] flex items-center gap-2">
                  <History className="w-5 h-5 text-[#0284C7]" />
                  <span>{t.estimator.savedQuotesTitle}</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("calculator")}
                  className="text-xs font-bold text-[#0284C7] hover:underline cursor-pointer"
                >
                  + {t.estimator.calculatorTab}
                </button>
              </div>

              {savedQuotes.length === 0 ? (
                <div className="p-12 text-center text-slate-500 text-sm">
                  {t.estimator.savedQuotesEmpty}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4 text-start font-mono">Ref</th>
                        <th className="py-3 px-4 text-start">
                          {t.estimator.projectTitleLabel}
                        </th>
                        <th className="py-3 px-4 text-start">
                          {t.estimator.clientNameLabel}
                        </th>
                        <th className="py-3 px-4 text-end font-mono">HT</th>
                        <th className="py-3 px-4 text-end font-mono">TTC</th>
                        <th className="py-3 px-4 text-center">Date</th>
                        <th className="py-3 px-4 text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {savedQuotes.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#0284C7] whitespace-nowrap">
                            {q.reference}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#1E293B]">
                            <div>{q.projectTitle}</div>
                            {q.projectLocation && (
                              <div className="text-xs font-normal text-slate-500">
                                {q.projectLocation}
                                {q.projectSurfaceM2
                                  ? ` • ${formatNumber(q.projectSurfaceM2, lang, 0)} m²`
                                  : ""}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {q.clientName}
                          </td>
                          <td className="py-3.5 px-4 text-end font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                            {formatMoney(q.totalHtMad, q.currency, lang)}
                          </td>
                          <td className="py-3.5 px-4 text-end font-mono text-xs font-bold tabular-nums text-[#1E293B] whitespace-nowrap">
                            {formatMoney(q.totalTtcMad, q.currency, lang)}
                          </td>
                          <td className="py-3.5 px-4 text-center text-xs text-slate-500 whitespace-nowrap">
                            {formatDate(q.createdAt, lang)}
                          </td>
                          <td className="py-3.5 px-4 text-end whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleLoadQuote(q)}
                                className="px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-amber-50 hover:border-amber-300 text-xs font-semibold text-[#1E293B] cursor-pointer"
                              >
                                {t.estimator.loadQuoteBtn}
                              </button>
                              <Link
                                href={`/quotes/${q.reference}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#1E293B] hover:bg-[#0F172A] text-white text-xs font-semibold"
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>{t.estimator.openPrintViewBtn}</span>
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleDeleteQuote(q.id)}
                                title={t.estimator.deleteQuoteBtn}
                                className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : (
            /* LIVE INTERACTIVE ESTIMATOR WORKSPACE */
            <div className="space-y-5">
              {/* Top Utility Bar: Presets + Currency + TVA */}
              <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider me-1">
                    {t.estimator.presetsLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => applyPreset("villa")}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-[#1E293B] cursor-pointer transition-colors"
                  >
                    {t.estimator.presetVilla}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("building")}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-[#1E293B] cursor-pointer transition-colors"
                  >
                    {t.estimator.presetBuilding}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("vrd")}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-[#1E293B] cursor-pointer transition-colors"
                  >
                    {t.estimator.presetVrd}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("zero")}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-200 bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-slate-600 cursor-pointer transition-colors"
                  >
                    {t.estimator.presetZero}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Currency Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      {t.estimator.currencyLabel}:
                    </span>
                    <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
                      {(["MAD", "EUR", "USD"] as CurrencyCode[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCurrency(c)}
                          className={cn(
                            "px-2.5 py-1 text-xs font-mono font-bold rounded cursor-pointer transition-all",
                            currency === c
                              ? "bg-[#1E293B] text-[#F59E0B] shadow-xs"
                              : "text-slate-600 hover:text-[#1E293B]"
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TVA Rate Input */}
                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor="tva-select"
                      className="text-xs font-bold text-slate-500"
                    >
                      {t.estimator.tvaLabel}:
                    </label>
                    <select
                      id="tva-select"
                      value={tvaRate}
                      onChange={(e) => setTvaRate(Number(e.target.value))}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono font-bold text-[#1E293B] focus:outline-none focus:border-[#0284C7]"
                    >
                      <option value={20}>20%</option>
                      <option value={14}>14%</option>
                      <option value={10}>10%</option>
                      <option value={0}>0% (Exo)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 2-Column Main Split: Calculator Left (8 cols) + Sticky Summary Right (4 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN: Metadata + Phase Tables */}
                <div className="lg:col-span-8 space-y-5 min-w-0">
                  {/* Project & Client Information Accordion Card */}
                  <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
                    <h2 className="text-sm font-bold text-[#1E293B] mb-3.5 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-xs bg-[#F59E0B]" />
                      <span>{t.estimator.projectInfoTitle}</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.estimator.projectTitleLabel} *
                        </label>
                        <input
                          type="text"
                          value={projectTitle}
                          onChange={(e) => setProjectTitle(e.target.value)}
                          placeholder={t.estimator.projectTitlePlaceholder}
                          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.estimator.surfaceLabel}
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={1}
                          value={projectSurface}
                          onChange={(e) => setProjectSurface(e.target.value)}
                          placeholder="320"
                          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.estimator.clientNameLabel} *
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder={t.estimator.clientNamePlaceholder}
                          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.estimator.locationLabel}
                        </label>
                        <input
                          type="text"
                          value={projectLocation}
                          onChange={(e) => setProjectLocation(e.target.value)}
                          placeholder={t.estimator.locationPlaceholder}
                          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          {t.estimator.clientPhoneLabel}
                        </label>
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+212 6..."
                          dir="ltr"
                          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phase Filter & Action Controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPhaseFilter("all")}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors",
                          phaseFilter === "all"
                            ? "bg-[#1E293B] text-white border-[#1E293B]"
                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                        )}
                      >
                        {t.estimator.filterAllPhases}
                      </button>
                      {PHASE_ORDER.filter(
                        (p) =>
                          p !== "materials" ||
                          lines.some((l) => l.category === "materials")
                      ).map((phase) => (
                        <button
                          key={phase}
                          type="button"
                          onClick={() => setPhaseFilter(phase)}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors",
                            phaseFilter === phase
                              ? "bg-[#F59E0B] text-[#0F172A] border-[#F59E0B] font-bold"
                              : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                          )}
                        >
                          {t.categories[phase].short}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowCatalogModal(true)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#0284C7]/40 bg-sky-50 hover:bg-[#0284C7] hover:text-white text-[#0284C7] text-xs font-bold px-3 py-1.5 transition-colors cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{t.estimator.addFromCatalog}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCustomModal(true)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-[#1E293B] text-xs font-bold px-3 py-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.estimator.addCustomLine}</span>
                      </button>
                      <button
                        type="button"
                        onClick={resetAllPrices}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1.5 cursor-pointer"
                        title={t.estimator.resetDefaults}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Active-only toggle */}
                  <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={onlyActive}
                        onChange={(e) => setOnlyActive(e.target.checked)}
                        className="rounded border-slate-300 accent-[#0284C7]"
                      />
                      <span className="font-medium">
                        {t.estimator.onlyActiveToggle}
                      </span>
                    </label>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {activeCount} {t.estimator.activeItemsCount}
                    </span>
                  </div>

                  {/* Phase Accordion Tables */}
                  {visiblePhases.map((phase, idx) => {
                    const phaseLines = lines.filter(
                      (l) =>
                        l.category === phase &&
                        (!onlyActive || l.quantity > 0)
                    );
                    const isOpen = openPhases[phase];
                    const Icon = PHASE_ICONS[phase];
                    const style = PHASE_COLORS[phase];
                    const phaseSub = phaseSubtotals[phase] ?? 0;
                    const phaseActiveCount = lines.filter(
                      (l) => l.category === phase && l.quantity > 0
                    ).length;

                    return (
                      <section
                        key={phase}
                        className="rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden"
                      >
                        {/* Phase Accordion Header */}
                        <button
                          type="button"
                          onClick={() =>
                            setOpenPhases((prev) => ({
                              ...prev,
                              [phase]: !prev[phase],
                            }))
                          }
                          className="w-full px-5 py-4 bg-slate-50/90 hover:bg-slate-100/80 border-b border-slate-200 flex items-center justify-between gap-3 text-start cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={cn(
                                "inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0",
                                style.badgeBg,
                                style.badgeText
                              )}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[11px] font-bold text-slate-400">
                                  0{idx + 1}
                                </span>
                                <h3 className="text-sm sm:text-base font-bold text-[#1E293B]">
                                  {t.categories[phase].title}
                                </h3>
                                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 tabular-nums">
                                  {phaseActiveCount}/{lines.filter((l) => l.category === phase).length}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 truncate hidden sm:block mt-0.5">
                                {t.categories[phase].desc}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="text-end">
                              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold hidden sm:block">
                                {t.estimator.phaseSubtotal}
                              </span>
                              <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums">
                                {formatMoney(phaseSub, currency, lang, 0)}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </button>

                        {isOpen && (
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs sm:text-sm border-collapse min-w-[680px]">
                              <thead>
                                <tr className="border-b border-slate-200 bg-white text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                  <th className="py-2.5 px-3 text-start font-mono w-20">
                                    {t.estimator.colCode}
                                  </th>
                                  <th className="py-2.5 px-3 text-start">
                                    {t.estimator.colDesignation}
                                  </th>
                                  <th className="py-2.5 px-2 text-center w-24">
                                    {t.estimator.colUnit}
                                  </th>
                                  <th className="py-2.5 px-2.5 text-end w-28">
                                    {t.estimator.colQty}
                                  </th>
                                  <th className="py-2.5 px-2.5 text-end w-36">
                                    {t.estimator.colUnitPrice} ({currency})
                                  </th>
                                  <th className="py-2.5 px-3 text-end w-36">
                                    {t.estimator.colSubtotal}
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {phaseLines.map((line) => {
                                  const subtotalMad =
                                    line.quantity * line.unitPriceMad;
                                  const isEdited =
                                    Math.abs(
                                      line.unitPriceMad - line.defaultPriceMad
                                    ) > 0.05;
                                  const displayPrice = Number(
                                    convertFromMad(
                                      line.unitPriceMad,
                                      currency
                                    ).toFixed(2)
                                  );
                                  const canToggleWeight =
                                    line.unit === "kg" || line.unit === "tonne";

                                  return (
                                    <tr
                                      key={line.uid}
                                      className={cn(
                                        "transition-colors",
                                        line.quantity > 0
                                          ? "bg-white hover:bg-amber-50/30"
                                          : "bg-slate-50/40 text-slate-500 hover:bg-slate-50"
                                      )}
                                    >
                                      <td className="py-3 px-3 align-top">
                                        <span className="inline-block font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                                          {line.code}
                                        </span>
                                      </td>

                                      <td className="py-3 px-3 align-top">
                                        <div className="flex items-start justify-between gap-2">
                                          <div>
                                            <div className="font-semibold text-[#1E293B] leading-snug">
                                              {pickLangText(
                                                lang,
                                                line.labelFr,
                                                line.labelAr,
                                                line.labelEn
                                              )}
                                            </div>
                                            {(line.specFr || line.specEn) && (
                                              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug max-w-md">
                                                {pickLangText(
                                                  lang,
                                                  line.specFr ?? "",
                                                  line.specAr ?? "",
                                                  line.specEn ?? ""
                                                )}
                                              </p>
                                            )}
                                          </div>
                                          {line.isCustom && (
                                            <button
                                              type="button"
                                              onClick={() => removeLine(line.uid)}
                                              title={t.estimator.removeLineTitle}
                                              className="p-1 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                                            >
                                              <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                          )}
                                        </div>
                                      </td>

                                      <td className="py-3 px-2 align-top text-center">
                                        {canToggleWeight ? (
                                          <button
                                            type="button"
                                            onClick={() => toggleKgTonne(line.uid)}
                                            title={t.estimator.toggleUnitHint}
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-sky-200 bg-sky-50 hover:bg-sky-100 text-[11px] font-mono font-bold text-[#0284C7] cursor-pointer"
                                          >
                                            <span>{localizeUnit(line.unit, lang)}</span>
                                            <ArrowLeftRight className="w-2.5 h-2.5" />
                                          </button>
                                        ) : (
                                          <span className="inline-block px-2 py-1 rounded bg-slate-100 text-[11px] font-mono font-semibold text-slate-700 whitespace-nowrap">
                                            {localizeUnit(line.unit, lang)}
                                          </span>
                                        )}
                                      </td>

                                      <td className="py-3 px-2.5 align-top">
                                        <input
                                          type="number"
                                          min={0}
                                          step="any"
                                          value={line.quantity === 0 ? "" : line.quantity}
                                          placeholder="0"
                                          onChange={(e) =>
                                            updateQty(line.uid, e.target.value)
                                          }
                                          aria-label={`${t.estimator.colQty} ${line.code}`}
                                          className={cn(
                                            "w-full rounded-md border px-2.5 py-1.5 text-end font-mono text-xs sm:text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B]",
                                            line.quantity > 0
                                              ? "border-slate-300 bg-white font-bold text-[#0F172A]"
                                              : "border-slate-200 bg-slate-50 text-slate-500"
                                          )}
                                        />
                                      </td>

                                      <td className="py-3 px-2.5 align-top">
                                        <div className="flex flex-col items-end gap-1">
                                          <div className="flex items-center gap-1 w-full">
                                            <input
                                              type="number"
                                              min={0}
                                              step="any"
                                              value={displayPrice}
                                              onChange={(e) =>
                                                updatePriceInCurrentCurrency(
                                                  line.uid,
                                                  e.target.value
                                                )
                                              }
                                              aria-label={`${t.estimator.colUnitPrice} ${line.code}`}
                                              className={cn(
                                                "w-full rounded-md border px-2.5 py-1.5 text-end font-mono text-xs sm:text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 focus:border-[#0284C7]",
                                                isEdited
                                                  ? "border-amber-400 bg-amber-50/70 text-amber-950 font-semibold"
                                                  : "border-slate-200 bg-white text-slate-700"
                                              )}
                                            />
                                            {isEdited && (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  resetRowPrice(line.uid)
                                                }
                                                title={t.estimator.resetPriceTitle}
                                                className="p-1 rounded text-amber-700 hover:bg-amber-100 cursor-pointer shrink-0"
                                              >
                                                <RotateCcw className="w-3.5 h-3.5" />
                                              </button>
                                            )}
                                          </div>
                                          {isEdited && (
                                            <span className="text-[10px] font-semibold text-amber-700">
                                              {t.estimator.editedBadge}
                                            </span>
                                          )}
                                        </div>
                                      </td>

                                      <td className="py-3 px-3 align-top text-end whitespace-nowrap">
                                        <span
                                          className={cn(
                                            "inline-block pt-1.5 font-mono text-xs sm:text-sm tabular-nums",
                                            subtotalMad > 0
                                              ? "font-extrabold text-[#1E293B]"
                                              : "text-slate-400"
                                          )}
                                        >
                                          {formatMoney(
                                            subtotalMad,
                                            currency,
                                            lang
                                          )}
                                        </span>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>
                    );
                  })}

                  {/* Technical Notes Box */}
                  <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
                    <label
                      htmlFor="quote-notes"
                      className="block text-xs font-bold text-[#1E293B] uppercase tracking-wider mb-2"
                    >
                      {t.estimator.notesLabel}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.estimator.notesPlaceholder}
                      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                {/* RIGHT COLUMN: STICKY DEVIS SUMMARY CARD */}
                <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
                  <div className="rounded-xl bg-white border border-slate-200 shadow-md overflow-hidden">
                    {/* Dark Slate Header */}
                    <div className="bg-[#1E293B] text-white px-5 py-4 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#F59E0B]">
                          {lastSavedQuote
                            ? lastSavedQuote.reference
                            : t.estimator.summaryRef}
                        </p>
                        <h2 className="text-base font-extrabold">
                          {t.estimator.summaryTitle}
                        </h2>
                      </div>
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-amber-300">
                        {currency}
                      </span>
                    </div>

                    <div className="p-5 space-y-5">
                      {/* Phase Breakdown Bar */}
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                          {t.estimator.summaryDistribution}
                        </p>
                        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
                          {PHASE_ORDER.map((phase) => {
                            const val = phaseSubtotals[phase] ?? 0;
                            const pct =
                              totalHtMad > 0 ? (val / totalHtMad) * 100 : 0;
                            if (pct <= 0) return null;
                            return (
                              <div
                                key={phase}
                                className={PHASE_COLORS[phase].bar}
                                style={{ width: `${pct}%` }}
                                title={`${t.categories[phase].short}: ${pct.toFixed(1)}%`}
                              />
                            );
                          })}
                        </div>
                        <div className="mt-3 space-y-2">
                          {PHASE_ORDER.map((phase) => {
                            const val = phaseSubtotals[phase] ?? 0;
                            if (phase === "materials" && val === 0) return null;
                            const pct =
                              totalHtMad > 0 ? (val / totalHtMad) * 100 : 0;
                            return (
                              <div
                                key={phase}
                                className="flex items-center justify-between text-xs gap-2"
                              >
                                <span className="flex items-center gap-2 text-slate-600 min-w-0">
                                  <span
                                    className={cn(
                                      "w-2.5 h-2.5 rounded-xs shrink-0",
                                      PHASE_COLORS[phase].bar
                                    )}
                                  />
                                  <span className="truncate">
                                    {t.categories[phase].short}
                                  </span>
                                  <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                                    {pct.toFixed(0)}%
                                  </span>
                                </span>
                                <span className="font-mono font-semibold text-[#1E293B] tabular-nums shrink-0">
                                  {formatMoney(val, currency, lang, 0)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Financial Totals */}
                      <div className="pt-4 border-t border-slate-200 space-y-2.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-600">
                            {t.estimator.summaryTotalHt}
                          </span>
                          <span className="font-mono font-bold text-[#1E293B] tabular-nums">
                            {formatMoney(totalHtMad, currency, lang)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-600">
                            {t.estimator.summaryTva} ({tvaRate}%)
                          </span>
                          <span className="font-mono font-semibold text-slate-700 tabular-nums">
                            {formatMoney(totalTvaMad, currency, lang)}
                          </span>
                        </div>
                      </div>

                      {/* Grand Total TTC Box */}
                      <div className="rounded-lg bg-[#0F172A] text-white p-4">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                          <span>{t.estimator.summaryTotalTtc}</span>
                          <span className="font-mono text-amber-400">
                            {activeCount} {t.estimator.activeItemsCount}
                          </span>
                        </div>
                        <div className="font-mono text-2xl font-extrabold text-[#F59E0B] tabular-nums tracking-tight">
                          {formatMoney(totalTtcMad, currency, lang)}
                        </div>
                        <div className="mt-2 pt-2 border-t border-slate-700/80 flex items-center justify-between text-xs">
                          <span className="text-slate-400">
                            {costPerM2Mad !== null
                              ? t.estimator.summaryCostPerM2
                              : t.estimator.summaryNoSurface}
                          </span>
                          {costPerM2Mad !== null && (
                            <span className="font-mono font-bold text-sky-300 tabular-nums">
                              {formatMoney(costPerM2Mad, currency, lang, 0)} /{" "}
                              {localizeUnit("m²", lang)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2.5">
                        <button
                          type="button"
                          onClick={handleSaveQuote}
                          disabled={saving}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 text-[#0F172A] font-bold text-sm px-4 py-3 shadow-xs transition-colors cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>
                            {saving
                              ? t.estimator.savingBtn
                              : t.estimator.saveQuoteBtn}
                          </span>
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={handlePrint}
                            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1E293B] hover:bg-[#0F172A] text-white font-semibold text-xs px-3 py-2.5 transition-colors cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5 text-[#F59E0B]" />
                            <span>{t.estimator.printQuoteBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleExportCsv}
                            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-[#1E293B] font-semibold text-xs px-3 py-2.5 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5 text-[#0284C7]" />
                            <span>{t.estimator.exportCsvBtn}</span>
                          </button>
                        </div>

                        {lastSavedQuote && (
                          <Link
                            href={`/quotes/${lastSavedQuote.reference}`}
                            className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs px-3 py-2 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>
                              {t.estimator.openPrintViewBtn}:{" "}
                              {lastSavedQuote.reference}
                            </span>
                          </Link>
                        )}

                        <Link
                          href={contactStudyHref}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-[#0284C7]/40 bg-sky-50 hover:bg-[#0284C7] hover:text-white text-[#0284C7] font-bold text-xs px-3 py-2.5 transition-colors"
                        >
                          <FileUp className="w-3.5 h-3.5" />
                          <span>{t.estimator.requestStudyBtn}</span>
                        </Link>
                      </div>

                      <p className="text-[10px] font-mono text-slate-400 text-center">
                        {t.estimator.rateNote}
                      </p>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PRINT-ONLY OFFICIAL SUMMARY TABLE */}
      <div className="hidden print-only">
        <PrintableQuoteSheet
          reference={lastSavedQuote?.reference ?? "PROFORMA-BQE"}
          issuedAtIso={lastSavedQuote?.createdAt ?? new Date().toISOString()}
          projectTitle={projectTitle}
          clientName={clientName || "Client CityMaker"}
          clientEmail={clientEmail}
          clientPhone={clientPhone}
          projectLocation={projectLocation}
          projectSurfaceM2={
            Number.isFinite(surfaceNum) && surfaceNum > 0 ? surfaceNum : null
          }
          notes={notes}
          currency={currency}
          tvaRate={tvaRate}
          lines={lines.map((l) => ({
            code: l.code,
            category: l.category,
            labelFr: l.labelFr,
            labelAr: l.labelAr,
            labelEn: l.labelEn,
            unit: l.unit,
            quantity: l.quantity,
            unitPriceMad: l.unitPriceMad,
            subtotalMad: l.quantity * l.unitPriceMad,
          }))}
          totalHtMad={totalHtMad}
          totalTvaMad={totalTvaMad}
          totalTtcMad={totalTtcMad}
          lang={lang}
          t={t}
        />
      </div>

      {/* MODAL: ADD CUSTOM LINE */}
      {showCustomModal && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-[#1E293B] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">{t.estimator.customModalTitle}</h3>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddCustomLine} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.estimator.customLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.estimator.customCategory}
                  </label>
                  <select
                    value={customCategory}
                    onChange={(e) =>
                      setCustomCategory(e.target.value as BpuCategory)
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {PHASE_ORDER.map((p) => (
                      <option key={p} value={p}>
                        {t.categories[p].short}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.estimator.customUnit}
                  </label>
                  <select
                    value={customUnit}
                    onChange={(e) => setCustomUnit(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {["m²", "m³", "ml", "kg", "tonne", "forfait", "U", "sac 50kg"].map(
                      (u) => (
                        <option key={u} value={u}>
                          {localizeUnit(u, lang)}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.estimator.customQty}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={customQty}
                    onChange={(e) => setCustomQty(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.estimator.customPrice} ({currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={customPriceDisplay}
                    onChange={(e) => setCustomPriceDisplay(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 rounded-md border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {t.estimator.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-xs font-bold text-[#0F172A] cursor-pointer"
                >
                  {t.estimator.addBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CATALOG PICKER */}
      {showCatalogModal && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl max-h-[82vh] flex flex-col rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-[#1E293B] text-white flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold">{t.estimator.catalogPickerTitle}</h3>
              <button
                type="button"
                onClick={() => setShowCatalogModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 border-b border-slate-200 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={catalogQuery}
                  onChange={(e) => setCatalogQuery(e.target.value)}
                  placeholder={t.estimator.catalogPickerSearch}
                  className="w-full rounded-md border border-slate-300 ps-9 pe-3 py-2 text-sm focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>
            <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
              {filteredCatalogPicker.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {item.code}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {t.categories[item.category].short}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1E293B] truncate mt-0.5">
                      {pickLangText(lang, item.nameFr, item.nameAr, item.nameEn)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                      {formatMoney(item.defaultPriceMad, currency, lang)} /{" "}
                      {localizeUnit(item.unit, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleImportFromCatalog(item)}
                      className="inline-flex items-center gap-1 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold px-2.5 py-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+10</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
