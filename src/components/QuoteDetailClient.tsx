"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import type { CurrencyCode, QuoteDTO } from "@/lib/types";
import { PrintableQuoteSheet } from "./PrintableQuoteSheet";
import { ArrowLeft, ArrowRight, FileUp, Printer } from "lucide-react";

export function QuoteDetailClient({ quote }: { quote: QuoteDTO }) {
  const { lang, dir, t } = useApp();
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>(
    quote.currency
  );
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 print:bg-white print:py-0">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 print:max-w-none print:px-0">
        {/* Toolbar (hidden in print) */}
        <div className="no-print mb-6 rounded-xl bg-white border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/estimator"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#1E293B]"
          >
            <BackIcon className="w-4 h-4" />
            <span>{t.quoteView.backToEstimator}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
              {(["MAD", "EUR", "USD"] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setDisplayCurrency(c)}
                  className={`px-2.5 py-1 text-xs font-mono font-bold rounded cursor-pointer ${
                    displayCurrency === c
                      ? "bg-[#1E293B] text-[#F59E0B]"
                      : "text-slate-600 hover:text-[#1E293B]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <Link
              href={`/contact?service=devis_global&quoteRef=${encodeURIComponent(
                quote.reference
              )}${
                quote.projectSurfaceM2
                  ? `&surface=${Math.round(quote.projectSurfaceM2)}`
                  : ""
              }&budget=${Math.round(quote.totalTtcMad)}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#0284C7]/40 bg-sky-50 hover:bg-[#0284C7] hover:text-white text-[#0284C7] text-xs font-bold px-3.5 py-2 transition-colors"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>{t.quoteView.requestStudy}</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold px-4 py-2 shadow-xs cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>{t.quoteView.printPdf}</span>
            </button>
          </div>
        </div>

        <PrintableQuoteSheet
          reference={quote.reference}
          issuedAtIso={quote.createdAt}
          projectTitle={quote.projectTitle}
          clientName={quote.clientName}
          clientEmail={quote.clientEmail}
          clientPhone={quote.clientPhone}
          projectLocation={quote.projectLocation}
          projectSurfaceM2={quote.projectSurfaceM2}
          notes={quote.notes}
          currency={displayCurrency}
          tvaRate={quote.tvaRate}
          lines={(quote.items ?? []).map((i) => ({
            code: i.code,
            category: i.category,
            labelFr: i.labelFr,
            labelAr: i.labelAr,
            labelEn: i.labelEn,
            unit: i.unit,
            quantity: i.quantity,
            unitPriceMad: i.unitPriceMad,
            subtotalMad: i.subtotalMad,
          }))}
          totalHtMad={quote.totalHtMad}
          totalTvaMad={quote.totalTvaMad}
          totalTtcMad={quote.totalTtcMad}
          lang={lang}
          t={t}
          className="shadow-md print-shadow-none"
        />
      </div>
    </div>
  );
}
