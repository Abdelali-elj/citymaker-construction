"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "./AppProvider";
import { pickLangText } from "@/lib/i18n";
import type { CurrencyCode, ProjectCategory, ProjectDTO } from "@/lib/types";
import {
  cn,
  formatCompactBudget,
  formatMoney,
  formatNumber,
  localizeUnit,
} from "@/lib/utils";
import {
  Building2,
  Calculator,
  Calendar,
  Clock,
  Layers,
  MapPin,
  Ruler,
  X,
} from "lucide-react";

const CATEGORIES: Array<ProjectCategory | "all"> = [
  "all",
  "residential",
  "commercial",
  "infrastructure",
  "industrial",
];

export function ProjectsView({
  initialProjects,
}: {
  initialProjects: ProjectDTO[];
}) {
  const searchParams = useSearchParams();
  const { lang, t, currency, setCurrency } = useApp();
  const [filter, setFilter] = useState<ProjectCategory | "all">(() => {
    const param = searchParams.get("category") as ProjectCategory | null;
    return param && CATEGORIES.includes(param) ? param : "all";
  });
  const [selected, setSelected] = useState<ProjectDTO | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return initialProjects;
    return initialProjects.filter((p) => p.category === filter);
  }, [initialProjects, filter]);

  const stats = useMemo(() => {
    const totalSurf = filtered.reduce((acc, p) => acc + p.surfaceM2, 0);
    const totalConc = filtered.reduce((acc, p) => acc + p.concreteVolumeM3, 0);
    const avgDur =
      filtered.length > 0
        ? Math.round(
            filtered.reduce((acc, p) => acc + p.durationMonths, 0) /
              filtered.length
          )
        : 0;
    return { totalSurf, totalConc, avgDur };
  }, [filtered]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header */}
      <section className="bg-[#1E293B] text-white border-b border-slate-700 blueprint-grid-dark">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                <Building2 className="w-4 h-4" />
                <span>{t.projects.eyebrow}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {t.projects.title}
              </h1>
              <p className="text-slate-300 mt-2 text-sm sm:text-base">
                {t.projects.subtitle}
              </p>
            </div>

            <div className="inline-flex rounded-md border border-slate-600 bg-slate-900/90 p-0.5 self-start lg:self-end">
              {(["MAD", "EUR", "USD"] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    "px-2.5 py-1.5 text-xs font-mono font-bold rounded cursor-pointer",
                    currency === c
                      ? "bg-[#F59E0B] text-[#0F172A]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Filter Pills + Live Aggregate Metrics */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "all"
                  ? initialProjects.length
                  : initialProjects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-all",
                    filter === cat
                      ? "bg-[#1E293B] text-[#F59E0B] border-[#1E293B]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400"
                  )}
                >
                  <span>{t.projectCategories[cat]}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] px-1.5 py-0.5 rounded-full tabular-nums",
                      filter === cat
                        ? "bg-slate-700 text-white"
                        : "bg-white text-slate-500"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
            <div>
              <span className="text-slate-500 block">{t.projects.totalSurfaceKpi}</span>
              <span className="font-mono font-extrabold text-[#1E293B] tabular-nums">
                {formatNumber(stats.totalSurf, lang, 0)} {localizeUnit("m²", lang)}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">{t.projects.totalConcreteKpi}</span>
              <span className="font-mono font-extrabold text-[#1E293B] tabular-nums">
                {formatNumber(stats.totalConc, lang, 0)} {localizeUnit("m³", lang)}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">{t.projects.avgDurationKpi}</span>
              <span className="font-mono font-extrabold text-[#0284C7] tabular-nums">
                {stats.avgDur} {t.projects.monthsUnit}
              </span>
            </div>
          </div>
        </div>

        {/* Projects Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl bg-white border border-slate-200 p-14 text-center text-slate-500">
            {t.projects.noProjects}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <Image
                    src={project.imageUrl}
                    alt={pickLangText(
                      lang,
                      project.titleFr,
                      project.titleAr,
                      project.titleEn
                    )}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent" />
                  <span className="absolute top-3 start-3 inline-flex items-center rounded-md bg-[#1E293B]/90 text-[#F59E0B] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                    {t.projectCategories[project.category]}
                  </span>
                  <span className="absolute top-3 end-3 inline-flex items-center rounded-md bg-white/90 text-[#1E293B] px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums">
                    {project.completionYear}
                  </span>
                  <span className="absolute bottom-3 start-3 inline-flex items-center gap-1 text-xs font-medium text-white">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                    {pickLangText(
                      lang,
                      project.locationFr,
                      project.locationAr,
                      project.locationEn
                    )}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#1E293B] group-hover:text-[#0284C7] transition-colors">
                      {pickLangText(
                        lang,
                        project.titleFr,
                        project.titleAr,
                        project.titleEn
                      )}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                      {pickLangText(
                        lang,
                        project.summaryFr,
                        project.summaryAr,
                        project.summaryEn
                      )}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-center pt-4 border-t border-slate-100">
                      <div className="rounded-md bg-slate-50 p-2 border border-slate-100">
                        <span className="block text-[10px] font-medium text-slate-500">
                          {t.projects.surfaceLabel}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                          {formatNumber(project.surfaceM2, lang, 0)} m²
                        </span>
                      </div>
                      <div className="rounded-md bg-amber-50/70 p-2 border border-amber-200/60">
                        <span className="block text-[10px] font-medium text-amber-800">
                          {t.projects.budgetLabel}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                          {formatCompactBudget(project.budgetMad, currency, lang)}
                        </span>
                      </div>
                      <div className="rounded-md bg-slate-50 p-2 border border-slate-100">
                        <span className="block text-[10px] font-medium text-slate-500">
                          {t.projects.durationLabel}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                          {project.durationMonths} {t.projects.monthsUnit}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="w-full rounded-md border border-slate-200 bg-slate-50 hover:bg-[#1E293B] hover:text-white hover:border-[#1E293B] text-[#1E293B] text-xs font-bold py-2.5 transition-colors cursor-pointer"
                    >
                      {t.projects.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* PROJECT TECHNICAL SHEET MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 sm:h-72 bg-slate-900 shrink-0">
              <Image
                src={selected.imageUrl}
                alt={pickLangText(
                  lang,
                  selected.titleFr,
                  selected.titleAr,
                  selected.titleEn
                )}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.projects.closeModal}
                className="absolute top-3 end-3 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white p-2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 inset-x-5 text-white">
                <span className="inline-block rounded bg-[#F59E0B] text-[#0F172A] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                  {t.projectCategories[selected.category]}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                  {pickLangText(
                    lang,
                    selected.titleFr,
                    selected.titleAr,
                    selected.titleEn
                  )}
                </h2>
                <p className="text-xs text-slate-200 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {pickLangText(
                    lang,
                    selected.locationFr,
                    selected.locationAr,
                    selected.locationEn
                  )}
                </p>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <p className="text-sm text-slate-700 leading-relaxed">
                {pickLangText(
                  lang,
                  selected.summaryFr,
                  selected.summaryAr,
                  selected.summaryEn
                )}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5 text-[#0284C7]" />
                    {t.projects.surfaceLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {formatNumber(selected.surfaceM2, lang, 0)}{" "}
                    {localizeUnit("m²", lang)}
                  </span>
                </div>
                <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                  <span className="text-[11px] text-amber-800 block">
                    {t.projects.budgetLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {formatMoney(selected.budgetMad, currency, lang, 0)}
                  </span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                    {t.projects.durationLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {selected.durationMonths} {t.projects.monthsUnit}
                  </span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-slate-600" />
                    {t.projects.concreteLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {formatNumber(selected.concreteVolumeM3, lang, 0)}{" "}
                    {localizeUnit("m³", lang)}
                  </span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <span className="text-[11px] text-slate-500 block">
                    {t.projects.steelLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {formatNumber(selected.steelTons, lang, 0)}{" "}
                    {localizeUnit("tonne", lang)}
                  </span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                    {t.projects.yearLabel}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums block mt-0.5">
                    {selected.completionYear}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {t.projects.scopeLabel}
                </p>
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  {pickLangText(
                    lang,
                    selected.scopeFr,
                    selected.scopeAr,
                    selected.scopeEn
                  )}
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  {t.projects.clientLabel}:{" "}
                  <strong className="text-slate-700">{selected.clientType}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-md border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {t.projects.closeModal}
                </button>
                <Link
                  href={`/estimator?preset=${
                    selected.category === "infrastructure"
                      ? "vrd"
                      : selected.surfaceM2 > 1000
                      ? "building"
                      : "villa"
                  }`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold px-4 py-2"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>{t.projects.estimateSimilar}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
