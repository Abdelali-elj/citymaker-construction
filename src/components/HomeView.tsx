"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { pickLangText } from "@/lib/i18n";
import type { BpuItemDTO, CurrencyCode, ProjectDTO } from "@/lib/types";
import {
  formatCompactBudget,
  formatMoney,
  formatNumber,
  localizeUnit,
} from "@/lib/utils";
import {
  ArrowRight,
  ArrowLeft,
  Building2,
  Calculator,
  CheckCircle2,
  Compass,
  FileUp,
  HardHat,
  Layers,
  MapPin,
  PaintBucket,
  Plus,
  Route,
  Ruler,
  TrendingDown,
  TrendingUp,
  Minus,
  Clock,
  ShieldCheck,
} from "lucide-react";

interface HomeViewProps {
  featuredProjects: ProjectDTO[];
  sampleMaterials: BpuItemDTO[];
}

export function HomeView({ featuredProjects, sampleMaterials }: HomeViewProps) {
  const router = useRouter();
  const {
    lang,
    dir,
    t,
    currency,
    setCurrency,
    queueBpuItemForEstimator,
    notify,
  } = useApp();

  // Interactive quick budget preview right inside the hero card
  const [quickSurface, setQuickSurface] = useState<number>(280);
  const [quickTier, setQuickTier] = useState<"go" | "tce" | "luxe">("tce");

  const rateMadPerM2 =
    quickTier === "go" ? 2450 : quickTier === "tce" ? 5400 : 7900;
  const quickHtMad = quickSurface * rateMadPerM2;
  const quickTtcMad = quickHtMad * 1.2;

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const kpis = [
    { value: "240+", label: t.home.kpiProjects, code: "PRJ" },
    { value: "85,400", label: t.home.kpiConcrete, code: "TON" },
    { value: "98.4%", label: t.home.kpiSatisfaction, code: "SAT" },
    { value: "48", label: t.home.kpiEngineers, code: "ENG" },
  ];

  const overviewServices = [
    {
      key: "gros_oeuvre",
      icon: Building2,
      code: "LOT 01",
      title:
        lang === "ar"
          ? "الأشغال الكبرى والأساسات"
          : lang === "en"
          ? "Structural Works"
          : "Gros Œuvre",
      desc:
        lang === "ar"
          ? "الحفر، الأساسات المسلحة، الأعمدة، الكمرات، البلاطات، البناء والعزل وفق معايير مقاومة الزلازل."
          : lang === "en"
          ? "Earthworks, RC footings, columns, beams, slabs, masonry and waterproofing built to RPS seismic code."
          : "Terrassement, fondations, béton armé poteaux/poutres/dalles, ferraillage HA, maçonnerie et étanchéité.",
      accent: "border-t-[#1E293B]",
      iconBg: "bg-slate-100 text-[#1E293B]",
      href: "/estimator?phase=gros_oeuvre",
    },
    {
      key: "second_oeuvre",
      icon: PaintBucket,
      code: "LOT 02",
      title:
        lang === "ar"
          ? "التشطيبات والأشغال الثانوية"
          : lang === "en"
          ? "Finishing & MEP"
          : "Second Œuvre",
      desc:
        lang === "ar"
          ? "التلييس والجبس، التبليط، الصباغة، السباكة الصحية، الكهرباء ونجارة الألمنيوم بزجاج مزدوج."
          : lang === "en"
          ? "Plastering, porcelain tiling, 3-coat painting, electrical & plumbing MEP systems, and glazing."
          : "Enduit, plâtre, carrelage grès cérame, peinture, plomberie, électricité CFO/CFA et menuiserie.",
      accent: "border-t-[#0284C7]",
      iconBg: "bg-sky-50 text-[#0284C7]",
      href: "/estimator?phase=second_oeuvre",
    },
    {
      key: "vrd",
      icon: Route,
      code: "LOT 03",
      title:
        lang === "ar"
          ? "الطرق والشبكات (VRD)"
          : lang === "en"
          ? "VRD Infrastructure"
          : "VRD & Voirie",
      desc:
        lang === "ar"
          ? "تسوية المسارات، طبقات GNF1، شبكات الصرف الصحي، التزفيت الساخن، الأرصفة والإنارة."
          : lang === "en"
          ? "Roadbed grading, GNF1 base courses, sewer & stormwater drainage, hot-mix asphalt and curbs."
          : "Terrassement voirie, couches GNF1, assainissement PVC CR8, enrobé à chaud, bordures T3 et regards.",
      accent: "border-t-emerald-600",
      iconBg: "bg-emerald-50 text-emerald-700",
      href: "/estimator?phase=vrd",
    },
    {
      key: "etudes",
      icon: Compass,
      code: "LOT 04",
      title:
        lang === "ar"
          ? "الدراسات التقنية والهندسية"
          : lang === "en"
          ? "Technical Studies"
          : "Études Techniques",
      desc:
        lang === "ar"
          ? "الهندسة المعمارية، حساب الخرسانة المسلحة، الطبوغرافيا، المنشآت الفنية وتتبع الأوراش."
          : lang === "en"
          ? "Architectural BIM plans, reinforced concrete modeling, land surveying, bridges & site OPC control."
          : "Architecture & BIM, étude de béton armé BAEL/RPS, topographie GNSS, ouvrages d'art et suivi OPC.",
      accent: "border-t-[#F59E0B]",
      iconBg: "bg-amber-50 text-amber-700",
      href: "/services",
    },
  ];

  const handleQuickAddMaterial = (item: BpuItemDTO) => {
    queueBpuItemForEstimator(item);
    const label = pickLangText(lang, item.nameFr, item.nameAr, item.nameEn);
    notify(`${t.estimator.addedLineToast}: ${label}`, "success");
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        {/* Background High-Res Photograph */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.01]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80')",
          }}
          aria-hidden="true"
        />
        {/* Crisp directional slate overlay */}
        <div
          className={`absolute inset-0 ${
            dir === "rtl"
              ? "bg-gradient-to-l from-[#0F172A]/95 via-[#1E293B]/88 to-[#0F172A]/60"
              : "bg-gradient-to-r from-[#0F172A]/95 via-[#1E293B]/88 to-[#0F172A]/60"
          }`}
          aria-hidden="true"
        />
        <div className="absolute inset-0 blueprint-grid-dark opacity-40" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>{t.home.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] text-white">
                {t.home.heroTitle}{" "}
                <span className="text-[#F59E0B]">{t.home.heroTitleHighlight}</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {t.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/estimator"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-sm sm:text-base px-6 py-3.5 shadow-lg shadow-amber-500/20 transition-all"
                >
                  <Calculator className="w-4 h-4 shrink-0" />
                  <span>{t.home.ctaPrimary}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-400/40 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base px-5 py-3.5 backdrop-blur-xs transition-all"
                >
                  <FileUp className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>{t.home.ctaSecondary}</span>
                </Link>
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200 px-2 py-2 transition-colors"
                >
                  <span>{t.home.ctaCatalog}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-slate-700/70">
                {t.home.trustItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Quick Cost Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-700/80 bg-[#1E293B]/92 backdrop-blur-md p-6 shadow-2xl">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-700">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
                      {lang === "ar"
                        ? "تقدير سريع فوري"
                        : lang === "en"
                        ? "Quick Live Preview"
                        : "Aperçu Rapide BTP"}
                    </p>
                    <h2 className="text-base font-bold text-white mt-0.5">
                      {lang === "ar"
                        ? "مؤشر الميزانية حسب المساحة"
                        : lang === "en"
                        ? "Indicative Budget by Area"
                        : "Ratio indicatif par surface"}
                    </h2>
                  </div>
                  <div className="inline-flex rounded-md bg-slate-900/90 p-0.5 border border-slate-700">
                    {(["MAD", "EUR", "USD"] as CurrencyCode[]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCurrency(c)}
                        className={`px-2 py-1 text-[11px] font-bold rounded cursor-pointer transition-colors ${
                          currency === c
                            ? "bg-[#0284C7] text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Construction Level Pills */}
                <div className="mt-4">
                  <label className="text-xs font-medium text-slate-300 block mb-2">
                    {lang === "ar"
                      ? "مستوى الأشغال"
                      : lang === "en"
                      ? "Delivery scope"
                      : "Niveau de finition"}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        {
                          id: "go",
                          fr: "Gros Œuvre",
                          ar: "هيكل فقط",
                          en: "Shell & Core",
                        },
                        {
                          id: "tce",
                          fr: "Standard TCE",
                          ar: "مفتاح باليد",
                          en: "Turnkey Std",
                        },
                        {
                          id: "luxe",
                          fr: "Haut Standing",
                          ar: "فاخر",
                          en: "Premium",
                        },
                      ] as const
                    ).map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setQuickTier(tier.id)}
                        className={`px-2.5 py-2 rounded-md text-xs font-semibold border cursor-pointer transition-all ${
                          quickTier === tier.id
                            ? "bg-[#F59E0B] border-[#F59E0B] text-[#0F172A] font-bold"
                            : "bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {pickLangText(lang, tier.fr, tier.ar, tier.en)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Surface Range Slider */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-300 font-medium">
                      {t.estimator.surfaceLabel}
                    </span>
                    <span className="font-mono font-bold text-white text-sm bg-slate-900 px-2.5 py-0.5 rounded border border-slate-700 tabular-nums">
                      {formatNumber(quickSurface, lang, 0)} {localizeUnit("m²", lang)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={2500}
                    step={20}
                    value={quickSurface}
                    onChange={(e) => setQuickSurface(Number(e.target.value))}
                    className="w-full accent-[#F59E0B] cursor-pointer"
                    aria-label={t.estimator.surfaceLabel}
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>80 m²</span>
                    <span>500 m²</span>
                    <span>1 500 m²</span>
                    <span>2 500 m²</span>
                  </div>
                </div>

                {/* Live Result Box */}
                <div className="mt-5 rounded-lg bg-slate-900/90 border border-slate-700/90 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{t.estimator.summaryTotalHt}</span>
                    <span className="font-mono font-semibold text-slate-200 tabular-nums">
                      {formatMoney(quickHtMad, currency, lang, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{t.estimator.summaryTva} (20%)</span>
                    <span className="font-mono text-slate-300 tabular-nums">
                      {formatMoney(quickHtMad * 0.2, currency, lang, 0)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      TTC
                    </span>
                    <span className="font-mono text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                      {formatMoney(quickTtcMad, currency, lang, 0)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    router.push(`/estimator?surface=${quickSurface}&preset=${quickSurface >= 900 ? "building" : "villa"}`)
                  }
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <span>
                    {lang === "ar"
                      ? "تفصيل هذا التقدير في الحاسبة"
                      : lang === "en"
                      ? "Detail this quote by line item"
                      : "Détailler ce devis poste par poste"}
                  </span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY STATISTICS BAR */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-slate-200 rtl:divide-x-reverse">
            {kpis.map((kpi) => (
              <div key={kpi.code} className="py-7 px-4 sm:px-6 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-xs bg-[#F59E0B]" />
                  <span className="text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                    {kpi.code}
                  </span>
                </div>
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1E293B] tabular-nums tracking-tight">
                  {kpi.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  {kpi.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. QUICK OVERVIEW OF SERVICES */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] blueprint-grid">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2">
                {t.home.servicesEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight">
                {t.home.servicesTitle}
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#0284C7] transition-colors shrink-0"
            >
              <span>{t.home.servicesViewAll}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {overviewServices.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.key}
                  href={srv.href}
                  className={`group rounded-lg bg-white border border-slate-200 border-t-4 ${srv.accent} p-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-lg ${srv.iconBg}`}
                      >
                        <Icon className="w-5 h-5 stroke-[1.75]" />
                      </span>
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        {srv.code}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#1E293B] group-hover:text-[#0284C7] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1E293B] group-hover:text-[#F59E0B] transition-colors">
                    <span>
                      {srv.key === "etudes"
                        ? t.services.requestServiceCta
                        : t.nav.ctaQuote}
                    </span>
                    <ArrowIcon className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CORE FEATURE SPOTLIGHT: INTERACTIVE SIMULATOR BANNER */}
      <section className="py-16 sm:py-20 bg-[#1E293B] text-white relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B]">
                <Layers className="w-4 h-4" />
                <span>{t.home.simulatorBannerEyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {t.home.simulatorBannerTitle}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.home.simulatorBannerText}
              </p>
              <ul className="space-y-2.5 pt-1">
                {t.home.simulatorBannerPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/estimator"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-sm sm:text-base px-6 py-3.5 transition-colors shadow-lg shadow-amber-500/15"
                >
                  <Calculator className="w-4 h-4" />
                  <span>{t.home.simulatorBannerCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Clean Architectural Mock BOQ Visual */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-white text-[#0F172A] border border-slate-700 shadow-2xl overflow-hidden">
                <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-2 font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    BQE // CM-2026-0101
                  </span>
                  <span className="text-amber-400">TVA 20% • {currency}</span>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    {
                      code: "TF-03",
                      label:
                        lang === "ar"
                          ? "الأساسات والقواعد المسلحة"
                          : lang === "en"
                          ? "RC Footings & Foundations"
                          : "Semelles & fondations BA",
                      qty: "45 m³",
                      pct: 12,
                      color: "bg-amber-500",
                      amountMad: 65250,
                    },
                    {
                      code: "GO-01",
                      label:
                        lang === "ar"
                          ? "الخرسانة المسلحة للأعمدة والأسقف"
                          : lang === "en"
                          ? "RC Columns, Beams & Slabs"
                          : "Béton armé poteaux/poutres/dalles",
                      qty: "120 m³",
                      pct: 36,
                      color: "bg-[#1E293B]",
                      amountMad: 198000,
                    },
                    {
                      code: "GO-02",
                      label:
                        lang === "ar"
                          ? "حديد التسليح HA FeE500"
                          : lang === "en"
                          ? "Rebar Steel HA FeE500"
                          : "Acier / Ferraillage HA FeE500",
                      qty: "11 000 kg",
                      pct: 29,
                      color: "bg-slate-600",
                      amountMad: 159500,
                    },
                    {
                      code: "SO-04",
                      label:
                        lang === "ar"
                          ? "السباكة والكهرباء (بالمتر المربع)"
                          : lang === "en"
                          ? "Plumbing & Electrical MEP"
                          : "Plomberie & Électricité",
                      qty: "280 m²",
                      pct: 21,
                      color: "bg-[#0284C7]",
                      amountMad: 117600,
                    },
                    {
                      code: "VRD-03",
                      label:
                        lang === "ar"
                          ? "التزفيت الإسفلتي الساخن"
                          : lang === "en"
                          ? "Hot-Mix Asphalt Paving"
                          : "Enrobé bitumineux BB 0/10",
                      qty: "180 m²",
                      pct: 10,
                      color: "bg-emerald-600",
                      amountMad: 53100,
                    },
                  ].map((row) => (
                    <div
                      key={row.code}
                      className="rounded-lg border border-slate-200 p-3 bg-slate-50/70"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 shrink-0">
                            {row.code}
                          </span>
                          <span className="font-semibold text-[#1E293B] truncate">
                            {row.label}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-[#1E293B] tabular-nums shrink-0">
                          {formatMoney(row.amountMad, currency, lang, 0)}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${row.color}`}
                            style={{ width: `${row.pct * 2.2}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {row.qty}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-slate-500">
                      {t.estimator.summaryTotalTtc}
                    </span>
                    <span className="font-mono text-lg font-extrabold text-[#1E293B] tabular-nums">
                      {formatMoney(593450 * 1.2, currency, lang, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS PORTFOLIO */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                {t.home.projectsEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight">
                {t.home.projectsTitle}
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                {t.home.projectsSubtitle}
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#0284C7] transition-colors shrink-0"
            >
              <span>{t.home.projectsViewAll}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects?category=${project.category}`}
                className="group rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-all flex flex-col"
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
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 start-3 inline-flex items-center rounded-md bg-[#1E293B]/90 text-[#F59E0B] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs">
                    {t.projectCategories[project.category]}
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
                    <h3 className="text-lg font-bold text-[#1E293B] group-hover:text-[#0284C7] transition-colors">
                      {pickLangText(
                        lang,
                        project.titleFr,
                        project.titleAr,
                        project.titleEn
                      )}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {pickLangText(
                        lang,
                        project.summaryFr,
                        project.summaryAr,
                        project.summaryEn
                      )}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded bg-slate-50 px-2 py-1.5">
                      <span className="block text-[10px] font-medium text-slate-500">
                        {t.projects.surfaceLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                        {formatNumber(project.surfaceM2, lang, 0)} m²
                      </span>
                    </div>
                    <div className="rounded bg-amber-50/70 px-2 py-1.5">
                      <span className="block text-[10px] font-medium text-amber-800">
                        {t.projects.budgetLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums">
                        {formatCompactBudget(project.budgetMad, currency, lang)}
                      </span>
                    </div>
                    <div className="rounded bg-slate-50 px-2 py-1.5">
                      <span className="block text-[10px] font-medium text-slate-500">
                        {t.projects.durationLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1E293B] tabular-nums inline-flex items-center gap-0.5">
                        <Clock className="w-3 h-3 text-[#0284C7]" />
                        {project.durationMonths} {t.projects.monthsUnit}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BPU MATERIALS REFERENCE STRIP */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2">
                {t.home.catalogPreviewEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight">
                {t.home.catalogPreviewTitle}
              </h2>
              <p className="text-slate-600 mt-1.5 text-sm sm:text-base">
                {t.home.catalogPreviewSubtitle}
              </p>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] hover:text-[#0369A1] shrink-0"
            >
              <span>{t.home.catalogPreviewCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleMaterials.map((item) => (
              <div
                key={item.id}
                className="rounded-lg bg-white border border-slate-200 p-4 flex items-center justify-between gap-3 hover:border-slate-300 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 truncate">
                      {item.densityOrNorm}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1E293B] truncate">
                    {pickLangText(lang, item.nameFr, item.nameAr, item.nameEn)}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="font-mono text-sm font-extrabold text-[#1E293B] tabular-nums">
                      {formatMoney(item.defaultPriceMad, currency, lang)}
                    </span>
                    <span className="text-xs text-slate-500">
                      / {localizeUnit(item.unit, lang)}
                    </span>
                    {item.priceTrend === "up" ? (
                      <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                    ) : item.priceTrend === "down" ? (
                      <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Minus className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickAddMaterial(item)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-[#F59E0B] hover:border-[#F59E0B] hover:text-[#0F172A] text-[#1E293B] text-xs font-bold px-2.5 py-2 transition-colors shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === "ar" ? "للعرض" : lang === "en" ? "Quote" : "Devis"}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM ENGINEERING STUDY CTA BAND */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#0284C7] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md relative overflow-hidden">
            <div className="absolute inset-0 blueprint-grid-dark opacity-30" aria-hidden="true" />
            <div className="relative max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-sky-100">
                <HardHat className="w-4 h-4 text-[#F59E0B]" />
                <span>PDF • DWG • DXF</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {t.home.ctaBandTitle}
              </h2>
              <p className="text-sky-100 text-sm sm:text-base leading-relaxed">
                {t.home.ctaBandText}
              </p>
            </div>
            <div className="relative flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-sm px-5 py-3 shadow-sm transition-colors"
              >
                <FileUp className="w-4 h-4" />
                <span>{t.home.ctaBandBtn1}</span>
              </Link>
              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 rounded-md bg-[#1E293B] hover:bg-[#0F172A] text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                <Ruler className="w-4 h-4 text-[#F59E0B]" />
                <span>{t.home.ctaBandBtn2}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
