"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Compass,
  DraftingCompass,
  HardHat,
  Landmark,
  Layers,
  ShieldCheck,
  Map as MapIcon,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  architecture: DraftingCompass,
  beton_arme: Layers,
  suivi_chantier: HardHat,
  topographie: MapIcon,
  genie_civil: Landmark,
};

const SERVICE_ACCENTS: Record<string, string> = {
  architecture: "border-t-[#0284C7]",
  beton_arme: "border-t-[#1E293B]",
  suivi_chantier: "border-t-[#F59E0B]",
  topographie: "border-t-emerald-600",
  genie_civil: "border-t-slate-700",
};

export function ServicesView() {
  const { dir, t } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header Banner with Engineering Photo */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden border-b border-slate-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
              <Compass className="w-4 h-4" />
              <span>{t.services.eyebrow}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t.services.title}
            </h1>
            <p className="text-slate-300 mt-3 text-base sm:text-lg leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 5 Detailed Discipline Cards */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.services.items.map((srv, index) => {
            const Icon = SERVICE_ICONS[srv.key] ?? Compass;
            const accent = SERVICE_ACCENTS[srv.key] ?? "border-t-[#1E293B]";
            const isFullWidth = index === 4;

            return (
              <article
                key={srv.key}
                className={`rounded-xl bg-white border border-slate-200 border-t-4 ${accent} p-6 sm:p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
                  isFullWidth ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 text-[#1E293B] shrink-0">
                        <Icon className="w-6 h-6 stroke-[1.6]" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-bold text-[#0284C7] uppercase tracking-wider">
                          {srv.code}
                        </span>
                        <h2 className="text-xl font-extrabold text-[#1E293B] leading-tight">
                          {srv.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                          {srv.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 font-mono font-semibold text-slate-700 border border-slate-200">
                        <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {srv.turnaround}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                      {t.services.deliverablesLabel}
                    </p>
                    <ul
                      className={`grid gap-2 ${
                        isFullWidth
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                          : "grid-cols-1 sm:grid-cols-2"
                      }`}
                    >
                      {srv.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#1E293B]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
                    <span>
                      {t.services.normsLabel}:{" "}
                      <strong className="text-[#1E293B]">{srv.norms}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/estimator"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#1E293B] text-xs font-bold px-3 py-2 transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>{t.services.estimateCta}</span>
                    </Link>
                    <Link
                      href={`/contact?service=${srv.key}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold px-3.5 py-2 transition-colors"
                    >
                      <span>{t.services.requestServiceCta}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4-Step Engineering Methodology */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[#1E293B] text-white p-8 sm:p-10 blueprint-grid-dark border border-slate-700">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t.services.processTitle}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-1.5">
              {t.services.processSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.services.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-lg bg-slate-900/80 border border-slate-700 p-5 space-y-2"
              >
                <span className="inline-block font-mono text-lg font-extrabold text-[#F59E0B]">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
