"use client";

import React from "react";
import { CityMakerLogo } from "./CityMakerLogo";
import type { Dictionary } from "@/lib/i18n";
import { pickLangText } from "@/lib/i18n";
import type { BpuCategory, CurrencyCode, LangCode } from "@/lib/types";
import {
  formatDate,
  formatMoney,
  formatNumber,
  localizeUnit,
  PHASE_ORDER,
} from "@/lib/utils";

export interface PrintableLine {
  code: string;
  category: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  unit: string;
  quantity: number;
  unitPriceMad: number;
  subtotalMad: number;
}

interface PrintableQuoteSheetProps {
  reference: string;
  issuedAtIso: string;
  projectTitle: string;
  clientName: string;
  clientEmail?: string | null;
  clientPhone?: string | null;
  projectLocation?: string | null;
  projectSurfaceM2?: number | null;
  notes?: string | null;
  currency: CurrencyCode;
  tvaRate: number;
  lines: PrintableLine[];
  totalHtMad: number;
  totalTvaMad: number;
  totalTtcMad: number;
  lang: LangCode;
  t: Dictionary;
  className?: string;
}

export function PrintableQuoteSheet({
  reference,
  issuedAtIso,
  projectTitle,
  clientName,
  clientEmail,
  clientPhone,
  projectLocation,
  projectSurfaceM2,
  notes,
  currency,
  tvaRate,
  lines,
  totalHtMad,
  totalTvaMad,
  totalTtcMad,
  lang,
  t,
  className = "",
}: PrintableQuoteSheetProps) {
  const activeLines = lines.filter((l) => l.quantity > 0);
  const grouped = PHASE_ORDER.map((phase) => ({
    phase,
    items: activeLines.filter((l) => l.category === phase),
  })).filter((g) => g.items.length > 0);

  // Include any line with an unexpected category just in case
  const otherItems = activeLines.filter(
    (l) => !PHASE_ORDER.includes(l.category as BpuCategory)
  );
  if (otherItems.length > 0) {
    grouped.push({ phase: "materials", items: otherItems });
  }

  const costPerM2Mad =
    projectSurfaceM2 && projectSurfaceM2 > 0 ? totalTtcMad / projectSurfaceM2 : null;

  return (
    <div
      className={`bg-white text-[#0F172A] border border-slate-200 rounded-xl p-6 sm:p-10 print:border-0 print:rounded-none print:p-0 ${className}`}
    >
      {/* Header Band */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b-2 border-[#1E293B]">
        <div className="space-y-2">
          <CityMakerLogo
            variant="dark"
            showSubtitle
            subtitle={t.brand.tagline}
          />
          <p className="text-xs text-slate-600 max-w-sm">
            {t.contact.officeAddress}
            <br />
            <span dir="ltr">{t.contact.officePhone}</span> •{" "}
            <span dir="ltr">{t.contact.officeEmail}</span>
          </p>
        </div>

        <div className="sm:text-end space-y-1">
          <span className="inline-block rounded bg-[#F59E0B] text-[#0F172A] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
            {t.estimator.printHeaderTitle}
          </span>
          <p className="font-mono text-lg font-extrabold text-[#1E293B] tabular-nums pt-1">
            {reference}
          </p>
          <p className="text-xs text-slate-600">
            {t.estimator.printIssuedOn}:{" "}
            <strong className="text-[#1E293B]">{formatDate(issuedAtIso, lang)}</strong>
          </p>
          <p className="text-xs text-slate-600">
            {t.estimator.printValidity}:{" "}
            <strong className="text-[#1E293B]">{t.estimator.printValidityValue}</strong>{" "}
            • {t.estimator.currencyLabel}:{" "}
            <strong className="font-mono text-[#1E293B]">{currency}</strong>
          </p>
        </div>
      </div>

      {/* Client & Project Metadata Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            {t.estimator.printClientBlock}
          </p>
          <p className="text-sm font-bold text-[#1E293B]">
            {clientName || "—"}
          </p>
          {clientEmail && (
            <p className="text-xs text-slate-600 mt-0.5" dir="ltr">
              {clientEmail}
            </p>
          )}
          {clientPhone && (
            <p className="text-xs text-slate-600" dir="ltr">
              {clientPhone}
            </p>
          )}
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-1.5">
            {t.estimator.printProjectBlock}
          </p>
          <p className="text-sm font-bold text-[#1E293B]">
            {projectTitle || "—"}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-600 mt-1">
            {projectLocation && <span>{projectLocation}</span>}
            {projectSurfaceM2 && projectSurfaceM2 > 0 ? (
              <span className="font-mono font-semibold text-[#1E293B] tabular-nums">
                {t.projects.surfaceLabel}: {formatNumber(projectSurfaceM2, lang, 0)}{" "}
                {localizeUnit("m²", lang)}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Itemized BOQ Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-[#1E293B] text-white">
              <th className="py-2.5 px-3 text-start font-mono font-bold uppercase tracking-wider w-20">
                {t.estimator.colCode}
              </th>
              <th className="py-2.5 px-3 text-start font-bold">
                {t.estimator.colDesignation}
              </th>
              <th className="py-2.5 px-2.5 text-center font-bold w-20">
                {t.estimator.colUnit}
              </th>
              <th className="py-2.5 px-3 text-end font-mono font-bold w-24">
                {t.estimator.colQty}
              </th>
              <th className="py-2.5 px-3 text-end font-mono font-bold w-32">
                {t.estimator.colUnitPrice}
              </th>
              <th className="py-2.5 px-3 text-end font-mono font-bold w-36">
                {t.estimator.colSubtotal}
              </th>
            </tr>
          </thead>
          <tbody>
            {grouped.map((group, gIdx) => {
              const phaseSubtotal = group.items.reduce(
                (acc, x) => acc + x.subtotalMad,
                0
              );
              const phaseLabel =
                t.categories[group.phase]?.title ?? group.phase;
              return (
                <React.Fragment key={group.phase}>
                  <tr className="bg-amber-50/90 border-t border-b border-amber-200/80">
                    <td
                      colSpan={5}
                      className="py-2 px-3 font-bold text-[#1E293B] text-xs"
                    >
                      <span className="font-mono text-amber-800 me-2">
                        0{gIdx + 1}.
                      </span>
                      {phaseLabel}
                    </td>
                    <td className="py-2 px-3 text-end font-mono font-bold text-amber-900 tabular-nums">
                      {formatMoney(phaseSubtotal, currency, lang)}
                    </td>
                  </tr>
                  {group.items.map((line, idx) => (
                    <tr
                      key={`${line.code}-${idx}`}
                      className="border-b border-slate-100 odd:bg-white even:bg-slate-50/40"
                    >
                      <td className="py-2 px-3 font-mono font-semibold text-slate-600 whitespace-nowrap">
                        {line.code}
                      </td>
                      <td className="py-2 px-3 font-medium text-[#0F172A]">
                        {pickLangText(
                          lang,
                          line.labelFr,
                          line.labelAr,
                          line.labelEn
                        )}
                      </td>
                      <td className="py-2 px-2.5 text-center text-slate-600 whitespace-nowrap">
                        {localizeUnit(line.unit, lang)}
                      </td>
                      <td className="py-2 px-3 text-end font-mono tabular-nums text-[#1E293B]">
                        {formatNumber(line.quantity, lang, 2)}
                      </td>
                      <td className="py-2 px-3 text-end font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {formatMoney(line.unitPriceMad, currency, lang)}
                      </td>
                      <td className="py-2 px-3 text-end font-mono font-bold tabular-nums text-[#1E293B] whitespace-nowrap">
                        {formatMoney(line.subtotalMad, currency, lang)}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Totals & Notes */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start print-break-inside-avoid">
        <div className="md:col-span-7 space-y-3">
          {notes && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <p className="font-bold text-[#1E293B] mb-1">
                {t.estimator.notesLabel}
              </p>
              <p className="whitespace-pre-line leading-relaxed">{notes}</p>
            </div>
          )}
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {t.estimator.printDisclaimer}
          </p>
          <p className="text-[10px] font-mono text-slate-400">
            {t.estimator.rateNote}
          </p>
        </div>

        <div className="md:col-span-5 rounded-lg border-2 border-[#1E293B] overflow-hidden">
          <div className="p-4 space-y-2.5 text-xs bg-white">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600">
                {t.estimator.summaryTotalHt}
              </span>
              <span className="font-mono font-bold text-[#1E293B] tabular-nums">
                {formatMoney(totalHtMad, currency, lang)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600">
                {t.estimator.summaryTva} ({formatNumber(tvaRate, lang, 1)}%)
              </span>
              <span className="font-mono font-semibold text-slate-700 tabular-nums">
                {formatMoney(totalTvaMad, currency, lang)}
              </span>
            </div>
            {costPerM2Mad !== null && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                <span>{t.estimator.summaryCostPerM2}</span>
                <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                  {formatMoney(costPerM2Mad, currency, lang, 0)} /{" "}
                  {localizeUnit("m²", lang)}
                </span>
              </div>
            )}
          </div>
          <div className="bg-[#1E293B] text-white px-4 py-3 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider">
              {t.estimator.summaryTotalTtc}
            </span>
            <span className="font-mono text-base sm:text-lg font-extrabold text-[#F59E0B] tabular-nums">
              {formatMoney(totalTtcMad, currency, lang)}
            </span>
          </div>
        </div>
      </div>

      {/* Signatures */}
      <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 print-break-inside-avoid">
        <div className="border border-dashed border-slate-300 rounded-lg p-4 h-24 flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-600">
            {t.estimator.printSignatureClient}
          </span>
          <span className="text-[10px] text-slate-400">
            Date & Signature
          </span>
        </div>
        <div className="border border-dashed border-slate-300 rounded-lg p-4 h-24 flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-600">
            {t.estimator.printSignatureCompany}
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            CityMaker • Génie Civil & BTP
          </span>
        </div>
      </div>
    </div>
  );
}
