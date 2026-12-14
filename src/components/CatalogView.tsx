"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { pickLangText } from "@/lib/i18n";
import type { BpuCategory, BpuItemDTO, CurrencyCode } from "@/lib/types";
import {
  cn,
  formatMoney,
  localizeUnit,
  PHASE_COLORS,
} from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Database,
  Minus,
  Pencil,
  Plus,
  Search,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";

const FILTER_ORDER: Array<BpuCategory | "all"> = [
  "all",
  "materials",
  "terrassement",
  "gros_oeuvre",
  "second_oeuvre",
  "vrd",
];

export function CatalogView({ initialItems }: { initialItems: BpuItemDTO[] }) {
  const {
    lang,
    dir,
    t,
    currency,
    setCurrency,
    queuedBpuItems,
    queueBpuItemForEstimator,
    notify,
  } = useApp();

  const [items, setItems] = useState<BpuItemDTO[]>(initialItems);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<BpuCategory | "all">("all");

  // Inline price editing (persists in PostgreSQL in canonical MAD)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingPriceMad, setEditingPriceMad] = useState<string>("");
  const [savingId, setSavingId] = useState<number | null>(null);

  // New BPU item modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formCode, setFormCode] = useState("");
  const [formCategory, setFormCategory] = useState<BpuCategory>("materials");
  const [formNameFr, setFormNameFr] = useState("");
  const [formNameAr, setFormNameAr] = useState("");
  const [formNameEn, setFormNameEn] = useState("");
  const [formSpec, setFormSpec] = useState("");
  const [formUnit, setFormUnit] = useState("m³");
  const [formPriceMad, setFormPriceMad] = useState("150");
  const [formNorm, setFormNorm] = useState("");
  const [formNote, setFormNote] = useState("");

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.nameFr.toLowerCase().includes(q) ||
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.specFr.toLowerCase().includes(q) ||
        item.specEn.toLowerCase().includes(q) ||
        (item.densityOrNorm ?? "").toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q)
      );
    });
  }, [items, search, category]);

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const startEdit = (item: BpuItemDTO) => {
    setEditingId(item.id);
    setEditingPriceMad(String(item.defaultPriceMad));
  };

  const commitEdit = async (id: number) => {
    const num = Number(editingPriceMad);
    if (!Number.isFinite(num) || num < 0) return;
    setSavingId(id);
    try {
      const res = await fetch(`/api/bpu/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ defaultPriceMad: num }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Update failed");
      setItems((prev) => prev.map((it) => (it.id === id ? json.item : it)));
      setEditingId(null);
      notify(t.catalog.priceUpdatedToast, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCode.trim() || !formNameFr.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/bpu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: formCode.trim().toUpperCase(),
          category: formCategory,
          nameFr: formNameFr.trim(),
          nameAr: formNameAr.trim() || formNameFr.trim(),
          nameEn: formNameEn.trim() || formNameFr.trim(),
          specFr: formSpec.trim() || formNameFr.trim(),
          specAr: formSpec.trim() || formNameAr.trim() || formNameFr.trim(),
          specEn: formSpec.trim() || formNameEn.trim() || formNameFr.trim(),
          unit: formUnit,
          defaultPriceMad: Number(formPriceMad) || 0,
          densityOrNorm: formNorm.trim() || null,
          supplierNote: formNote.trim() || null,
          priceTrend: "stable",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not create item");
      setItems((prev) => [...prev, json.item]);
      setShowAddModal(false);
      setFormCode("");
      setFormNameFr("");
      setFormNameAr("");
      setFormNameEn("");
      setFormSpec("");
      setFormNorm("");
      setFormNote("");
      notify(t.catalog.materialCreatedToast, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error", "error");
    } finally {
      setCreating(false);
    }
  };

  const handleQueue = (item: BpuItemDTO) => {
    queueBpuItemForEstimator(item);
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

  const queuedCodes = new Set(queuedBpuItems.map((i) => i.code));

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Page Header */}
      <section className="bg-[#1E293B] text-white border-b border-slate-700 blueprint-grid-dark">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                <Database className="w-4 h-4" />
                <span>{t.catalog.eyebrow}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {t.catalog.title}
              </h1>
              <p className="text-slate-300 mt-2 text-sm sm:text-base">
                {t.catalog.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="inline-flex rounded-md border border-slate-600 bg-slate-900/90 p-0.5">
                {(["MAD", "EUR", "USD"] as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={cn(
                      "px-2.5 py-1.5 text-xs font-mono font-bold rounded cursor-pointer",
                      currency === c
                        ? "bg-[#0284C7] text-white"
                        : "text-slate-300 hover:text-white"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-xs sm:text-sm px-4 py-2 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{t.catalog.addMaterialBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-6 space-y-5">
        {/* Queued items callout bar */}
        {queuedBpuItems.length > 0 && (
          <div className="rounded-lg bg-amber-50 border border-amber-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-950">
              <Calculator className="w-4 h-4 text-[#D97706]" />
              <span>
                <strong className="font-mono">{queuedBpuItems.length}</strong>{" "}
                {lang === "ar"
                  ? "مواد جاهزة للإدراج في حاسبة عرض السعر"
                  : lang === "en"
                  ? "item(s) queued for your live estimate"
                  : "article(s) prêt(s) à intégrer dans votre devis"}
              </span>
            </div>
            <Link
              href="/estimator"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E293B] hover:bg-[#0F172A] text-[#F59E0B] text-xs font-bold px-3.5 py-2"
            >
              <span>{t.catalog.goToDevis}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Search & Category Tabs */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full rounded-lg border border-slate-300 ps-10 pe-9 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              {filtered.length} / {items.length} {t.catalog.totalRefs}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_ORDER.map((cat) => {
              const active = category === cat;
              const label =
                cat === "all"
                  ? t.catalog.allCategories
                  : t.categories[cat].short;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all",
                    active
                      ? "bg-[#1E293B] text-[#F59E0B] border-[#1E293B] font-bold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400"
                  )}
                >
                  <span>{label}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] px-1.5 py-0.5 rounded-full tabular-nums",
                      active ? "bg-slate-700 text-white" : "bg-white text-slate-500"
                    )}
                  >
                    {countsByCategory[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* High-Density BPU Table */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-14 text-center text-slate-500 text-sm">
              {t.catalog.noResults}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#1E293B] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 text-start font-mono w-24">
                      {t.catalog.colCode}
                    </th>
                    <th className="py-3.5 px-4 text-start">
                      {t.catalog.colMaterial}
                    </th>
                    <th className="py-3.5 px-3 text-start w-44">
                      {t.catalog.colNorm}
                    </th>
                    <th className="py-3.5 px-3 text-center w-24">
                      {t.catalog.colUnit}
                    </th>
                    <th className="py-3.5 px-4 text-end font-mono w-40">
                      {t.catalog.colPriceHt} ({currency})
                    </th>
                    <th className="py-3.5 px-3 text-center w-28">
                      {t.catalog.colTrend}
                    </th>
                    <th className="py-3.5 px-4 text-end w-36">
                      {t.catalog.colAction}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((item) => {
                    const isEditing = editingId === item.id;
                    const isQueued = queuedCodes.has(item.code);
                    const style = PHASE_COLORS[item.category];

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/90 transition-colors"
                      >
                        <td className="py-3.5 px-4 align-top">
                          <span className="inline-block font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[#1E293B]">
                            {item.code}
                          </span>
                          <span
                            className={cn(
                              "mt-1.5 inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded border whitespace-nowrap",
                              style.badgeBg,
                              style.badgeText
                            )}
                          >
                            {t.categories[item.category].short}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 align-top">
                          <div className="font-bold text-[#1E293B]">
                            {pickLangText(
                              lang,
                              item.nameFr,
                              item.nameAr,
                              item.nameEn
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed max-w-lg">
                            {pickLangText(
                              lang,
                              item.specFr,
                              item.specAr,
                              item.specEn
                            )}
                          </p>
                          {item.supplierNote && (
                            <span className="inline-block mt-1 text-[11px] text-slate-400">
                              • {item.supplierNote}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-3 align-top">
                          <span className="font-mono text-xs text-slate-600">
                            {item.densityOrNorm || "—"}
                          </span>
                        </td>

                        <td className="py-3.5 px-3 align-top text-center">
                          <span className="inline-block px-2 py-1 rounded bg-slate-100 font-mono text-xs font-semibold text-slate-700 whitespace-nowrap">
                            {localizeUnit(item.unit, lang)}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 align-top text-end">
                          {isEditing ? (
                            <div className="flex flex-col items-end gap-1">
                              <div className="inline-flex items-center gap-1">
                                <input
                                  type="number"
                                  min={0}
                                  step="any"
                                  value={editingPriceMad}
                                  onChange={(e) =>
                                    setEditingPriceMad(e.target.value)
                                  }
                                  className="w-24 rounded border border-[#0284C7] px-2 py-1 text-end font-mono text-xs font-bold tabular-nums focus:outline-none"
                                  autoFocus
                                />
                                <button
                                  type="button"
                                  disabled={savingId === item.id}
                                  onClick={() => commitEdit(item.id)}
                                  className="p-1 rounded bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                                  title={t.catalog.savePrice}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="p-1 rounded bg-slate-200 text-slate-600 hover:bg-slate-300 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-[10px] font-mono text-slate-400">
                                MAD HT
                              </span>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 group">
                              <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums whitespace-nowrap">
                                {formatMoney(item.defaultPriceMad, currency, lang)}
                              </span>
                              <button
                                type="button"
                                onClick={() => startEdit(item)}
                                title={t.catalog.editPrice}
                                className="p-1 rounded text-slate-400 hover:text-[#0284C7] hover:bg-sky-50 cursor-pointer transition-colors"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>

                        <td className="py-3.5 px-3 align-top text-center">
                          {item.priceTrend === "up" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-800 whitespace-nowrap">
                              <TrendingUp className="w-3 h-3" />
                              {t.catalog.trendUp}
                            </span>
                          ) : item.priceTrend === "down" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
                              <TrendingDown className="w-3 h-3" />
                              {t.catalog.trendDown}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 whitespace-nowrap">
                              <Minus className="w-3 h-3" />
                              {t.catalog.trendStable}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 align-top text-end whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleQueue(item)}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-md text-xs font-bold px-3 py-1.5 transition-colors cursor-pointer",
                              isQueued
                                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                : "bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A]"
                            )}
                          >
                            {isQueued ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.catalog.addedToDevis}</span>
                              </>
                            ) : (
                              <span>{t.catalog.addToDevis}</span>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 text-center px-4">
          {t.catalog.disclaimer} — {t.estimator.rateNote}
        </p>
      </div>

      {/* ADD NEW BPU ITEM MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-5 py-4 bg-[#1E293B] text-white flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold">{t.catalog.modalTitle}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={handleCreateItem}
              className="p-5 space-y-3.5 overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldCode} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="MAT-11"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldCategory}
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as BpuCategory)
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {(
                      [
                        "materials",
                        "terrassement",
                        "gros_oeuvre",
                        "second_oeuvre",
                        "vrd",
                      ] as BpuCategory[]
                    ).map((c) => (
                      <option key={c} value={c}>
                        {t.categories[c].short}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.catalog.fieldNameFr} *
                </label>
                <input
                  type="text"
                  required
                  value={formNameFr}
                  onChange={(e) => setFormNameFr(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldNameEn}
                  </label>
                  <input
                    type="text"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldNameAr}
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={formNameAr}
                    onChange={(e) => setFormNameAr(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.catalog.fieldSpec}
                </label>
                <textarea
                  rows={2}
                  value={formSpec}
                  onChange={(e) => setFormSpec(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldUnit}
                  </label>
                  <select
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {["m³", "m²", "ml", "kg", "tonne", "sac 50kg", "U", "forfait"].map(
                      (u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldPriceMad} *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    step="any"
                    value={formPriceMad}
                    onChange={(e) => setFormPriceMad(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldNorm}
                  </label>
                  <input
                    type="text"
                    value={formNorm}
                    onChange={(e) => setFormNorm(e.target.value)}
                    placeholder="NM 10.1.004"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.catalog.fieldNote}
                  </label>
                  <input
                    type="text"
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-md border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {t.estimator.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 text-xs font-bold text-[#0F172A] cursor-pointer"
                >
                  {creating ? "..." : t.catalog.savePrice}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
