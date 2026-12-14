"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { CityMakerLogo } from "./CityMakerLogo";
import { MapPin, Phone, Mail, ShieldCheck, Clock } from "lucide-react";

export function Footer() {
  const { t, lang, setLang } = useApp();

  return (
    <footer className="no-print bg-[#1E293B] text-slate-300 border-t-4 border-[#F59E0B]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <CityMakerLogo
              variant="light"
              showSubtitle
              subtitle={t.brand.tagline}
            />
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-amber-300/90 bg-slate-800/80 border border-slate-700 rounded-md px-3 py-1.5">
              <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>ISO 9001 • RPS 2011 • NM</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#F59E0B] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/estimator"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {t.nav.estimator}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {t.nav.catalog}
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {t.services.items.map((srv) => (
                <li key={srv.key}>
                  <Link
                    href={`/contact?service=${srv.key}`}
                    className="hover:text-white transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>{t.contact.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  {t.contact.officePhone}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span dir="ltr">{t.contact.officeEmail}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span className="text-xs">{t.contact.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} CityMaker BTP. {t.footer.rights} —{" "}
            <span className="text-slate-500">{t.footer.certifications}</span>
          </p>
          <div className="flex items-center gap-2">
            {(["fr", "ar", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                  lang === code
                    ? "bg-[#F59E0B] text-[#0F172A]"
                    : "bg-slate-800 text-slate-300 hover:text-white"
                }`}
              >
                {code === "fr" ? "Français" : code === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
