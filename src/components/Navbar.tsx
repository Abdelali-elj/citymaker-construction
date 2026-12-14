"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import { CityMakerLogo } from "./CityMakerLogo";
import { Calculator, Menu, X, Globe } from "lucide-react";
import type { LangCode } from "@/lib/types";
import { cn } from "@/lib/utils";

const LANG_OPTIONS: Array<{ code: LangCode; label: string; title: string }> = [
  { code: "fr", label: "FR", title: "Français" },
  { code: "ar", label: "AR", title: "العربية (RTL)" },
  { code: "en", label: "EN", title: "English" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t, queuedBpuItems } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/estimator", label: t.nav.estimator, badge: queuedBpuItems.length },
    { href: "/catalog", label: t.nav.catalog },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {/* Subtle top amber engineering rule */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[#1E293B] via-[#F59E0B] to-[#0284C7]" />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <CityMakerLogo
              variant="dark"
              showSubtitle
              subtitle={lang === "ar" ? "الهندسة المدنية BTP" : "Génie Civil • BTP"}
            />
          </Link>

          {/* Desktop Navigation — single-line links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap",
                    active
                      ? "text-[#1E293B] bg-amber-50/90"
                      : "text-slate-600 hover:text-[#1E293B] hover:bg-slate-100/80"
                  )}
                >
                  <span>{link.label}</span>
                  {link.badge ? (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-[#F59E0B] text-[#0F172A] tabular-nums">
                      {link.badge}
                    </span>
                  ) : null}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[#F59E0B]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Segmented FR / AR / EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400 mx-1.5 hidden sm:block shrink-0" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  onClick={() => setLang(opt.code)}
                  className={cn(
                    "px-2 py-1 text-xs font-bold rounded transition-all cursor-pointer whitespace-nowrap",
                    lang === opt.code
                      ? "bg-[#1E293B] text-[#F59E0B] shadow-xs"
                      : "text-slate-600 hover:text-[#1E293B]"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Primary CTA Button */}
            <Link
              href="/estimator"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-xs xl:text-sm px-3.5 py-2 shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>{t.nav.ctaQuote}</span>
            </Link>

            {/* Mobile drawer toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <nav className="mx-auto max-w-[1280px] px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-semibold transition-colors",
                    active
                      ? "bg-amber-50 text-[#1E293B] border-s-2 border-[#F59E0B]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#1E293B]"
                  )}
                >
                  <span>{link.label}</span>
                  {link.badge ? (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold rounded-full bg-[#F59E0B] text-[#0F172A]">
                      {link.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <Link
              href="/estimator"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-bold text-sm px-4 py-2.5"
            >
              <Calculator className="w-4 h-4" />
              <span>{t.nav.ctaQuote}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
