import React from "react";
import Link from "next/link";
import { Calculator, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center bg-[#F8FAFC] blueprint-grid px-4 py-16">
      <div className="max-w-md w-full rounded-xl bg-white border border-slate-200 shadow-sm p-8 text-center space-y-4">
        <span className="inline-block font-mono text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded bg-amber-100 text-amber-900">
          HTTP 404
        </span>
        <h1 className="text-2xl font-extrabold text-[#1E293B]">
          Page introuvable / Not Found
        </h1>
        <p className="text-sm text-slate-600">
          La page ou le devis demandé n&apos;existe pas ou a été supprimé.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1E293B] hover:bg-[#0F172A] text-white text-xs font-bold px-4 py-2.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Accueil</span>
          </Link>
          <Link
            href="/estimator"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold px-4 py-2.5"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulateur BTP</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
