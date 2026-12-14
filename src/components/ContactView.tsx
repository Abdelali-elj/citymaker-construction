"use client";

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "./AppProvider";
import type { QuoteRequestDTO } from "@/lib/types";
import { cn, formatDate, formatFileSize } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  Download,
  FileText,
  FileUp,
  Mail,
  MapPin,
  Phone,
  Send,
  Trash2,
} from "lucide-react";

const ALLOWED_EXT = [".pdf", ".dwg", ".dxf", ".png", ".jpg", ".jpeg"];
const MAX_BYTES = 15 * 1024 * 1024;

export function ContactView({
  initialRequests,
}: {
  initialRequests: QuoteRequestDTO[];
}) {
  const searchParams = useSearchParams();
  const { lang, t, notify } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [requests, setRequests] = useState<QuoteRequestDTO[]>(initialRequests);
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState(() => {
    const srv = searchParams.get("service");
    return srv && srv in t.contact.serviceOptions ? srv : "devis_global";
  });
  const [projectLocation, setProjectLocation] = useState("");
  const [estimatedSurfaceM2, setEstimatedSurfaceM2] = useState(
    () => searchParams.get("surface") ?? ""
  );
  const [estimatedBudgetMad, setEstimatedBudgetMad] = useState(
    () => searchParams.get("budget") ?? ""
  );
  const [linkedQuoteRef, setLinkedQuoteRef] = useState(
    () => searchParams.get("quoteRef") ?? ""
  );
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<QuoteRequestDTO | null>(
    null
  );

  const validateAndSetFile = (candidate: File | null) => {
    setFileError(null);
    if (!candidate) {
      setFile(null);
      return;
    }
    const lower = candidate.name.toLowerCase();
    const validExt = ALLOWED_EXT.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setFileError(t.contact.uploadInvalidType);
      setFile(null);
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setFileError(t.contact.uploadTooLarge);
      setFile(null);
      return;
    }
    setFile(candidate);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const dropped = e.dataTransfer.files?.[0] ?? null;
    validateAndSetFile(dropped);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("company", company.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("serviceType", serviceType);
      formData.append("projectLocation", projectLocation.trim());
      formData.append("estimatedSurfaceM2", estimatedSurfaceM2.trim());
      formData.append("estimatedBudgetMad", estimatedBudgetMad.trim());
      formData.append("linkedQuoteRef", linkedQuoteRef.trim());
      formData.append("message", message.trim());
      formData.append("language", lang);
      if (file) {
        formData.append("attachment", file);
      }

      const res = await fetch("/api/quote-requests", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Submission failed");
      }

      const created: QuoteRequestDTO = json.request;
      setSubmittedRecord(created);
      setRequests((prev) => [created, ...prev]);
      notify(`${t.contact.successTitle} (${created.reference})`, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Submission failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setFullName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setProjectLocation("");
    setMessage("");
    setFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* Header Banner */}
      <section className="bg-[#1E293B] text-white border-b border-slate-700 blueprint-grid-dark">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
              <FileUp className="w-4 h-4" />
              <span>{t.contact.eyebrow}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.contact.title}
            </h1>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              {t.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: FORM CARD (8 cols) */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-[#1E293B]">
                  {t.contact.formTitle}
                </h2>
                <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
                  PDF / DWG / DXF
                </span>
              </div>

              {submittedRecord ? (
                <div className="p-8 sm:p-10 text-center space-y-5">
                  <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-lg mx-auto">
                    <h3 className="text-xl font-extrabold text-[#1E293B]">
                      {t.contact.successTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t.contact.successBody}
                    </p>
                  </div>
                  <div className="inline-flex flex-col items-center rounded-lg bg-slate-50 border border-slate-200 px-6 py-3">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      {t.contact.successRef}
                    </span>
                    <span className="font-mono text-xl font-extrabold text-[#0284C7] mt-0.5">
                      {submittedRecord.reference}
                    </span>
                  </div>

                  {submittedRecord.attachmentStoredName && (
                    <div className="flex justify-center">
                      <a
                        href={`/api/uploads/${submittedRecord.attachmentStoredName}`}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#1E293B] px-4 py-2.5"
                      >
                        <Download className="w-4 h-4 text-[#0284C7]" />
                        <span>
                          {t.contact.downloadPlan} (
                          {submittedRecord.attachmentOriginalName})
                        </span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-sm font-bold px-5 py-2.5 cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.company}
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.email}
                      </label>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        minLength={6}
                        dir="ltr"
                        placeholder="+212 6..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.serviceType}
                      </label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      >
                        {Object.entries(t.contact.serviceOptions).map(
                          ([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.location}
                      </label>
                      <input
                        type="text"
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        placeholder="Casablanca, Rabat, Tanger..."
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.surface}
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={estimatedSurfaceM2}
                        onChange={(e) => setEstimatedSurfaceM2(e.target.value)}
                        placeholder="320"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.budget}
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={estimatedBudgetMad}
                        onChange={(e) => setEstimatedBudgetMad(e.target.value)}
                        placeholder="1500000"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.contact.linkedQuote}
                      </label>
                      <input
                        type="text"
                        value={linkedQuoteRef}
                        onChange={(e) => setLinkedQuoteRef(e.target.value)}
                        placeholder="CM-2026-0101"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-mono uppercase"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.contact.message}
                    </label>
                    <textarea
                      rows={4}
                      required
                      minLength={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 focus:border-[#0284C7]"
                    />
                  </div>

                  {/* PDF / DWG Plan Dropzone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.contact.uploadTitle}
                    </label>
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={() => setDragActive(false)}
                      onDrop={handleDrop}
                      className={cn(
                        "rounded-lg border-2 border-dashed p-5 text-center transition-colors",
                        dragActive
                          ? "border-[#F59E0B] bg-amber-50/70"
                          : "border-slate-300 bg-slate-50/70 hover:border-[#0284C7]"
                      )}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
                        onChange={(e) =>
                          validateAndSetFile(e.target.files?.[0] ?? null)
                        }
                        className="hidden"
                        id="plan-file-upload"
                      />

                      {file ? (
                        <div className="flex items-center justify-between gap-3 bg-white rounded-md border border-slate-200 px-4 py-3 text-start">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-md bg-sky-50 border border-sky-200 text-[#0284C7] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#1E293B] truncate">
                                {file.name}
                              </p>
                              <p className="text-xs font-mono text-slate-500">
                                {formatFileSize(file.size)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setFile(null);
                              if (fileInputRef.current)
                                fileInputRef.current.value = "";
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{t.contact.uploadRemove}</span>
                          </button>
                        </div>
                      ) : (
                        <label
                          htmlFor="plan-file-upload"
                          className="cursor-pointer flex flex-col items-center gap-2"
                        >
                          <FileUp className="w-7 h-7 text-[#0284C7]" />
                          <p className="text-sm text-slate-700">
                            {t.contact.uploadHint}{" "}
                            <span className="font-bold text-[#0284C7] underline">
                              {t.contact.uploadBrowse}
                            </span>
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">
                            {t.contact.uploadAccepted}
                          </p>
                        </label>
                      )}
                    </div>
                    {fileError && (
                      <p className="text-xs font-semibold text-red-600 mt-1.5">
                        {fileError}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 text-[#0F172A] font-bold text-sm px-7 py-3 shadow-xs transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting
                          ? t.contact.submittingBtn
                          : t.contact.submitBtn}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT: OFFICE CARD + RECENT SUBMITTED REQUESTS */}
          <aside className="lg:col-span-5 xl:col-span-4 space-y-5">
            {/* Engineering Office Card */}
            <div className="rounded-xl bg-[#1E293B] text-white p-6 shadow-sm border border-slate-700 space-y-4">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#F59E0B]" />
                <span>{t.contact.officeTitle}</span>
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" />
                  <span>{t.contact.officeAddress}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span dir="ltr" className="font-mono">
                    {t.contact.officePhone}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span dir="ltr">{t.contact.officeEmail}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-400">
                    {t.contact.officeHours}
                  </span>
                </li>
              </ul>
              <div className="pt-3 border-t border-slate-700 grid grid-cols-2 gap-2 text-center font-mono text-xs">
                <div className="rounded bg-slate-900/80 p-2.5 border border-slate-700">
                  <span className="block text-amber-400 font-extrabold text-sm">
                    24–48h
                  </span>
                  <span className="text-[10px] text-slate-400">SLA Response</span>
                </div>
                <div className="rounded bg-slate-900/80 p-2.5 border border-slate-700">
                  <span className="block text-sky-400 font-extrabold text-sm">
                    15 MB
                  </span>
                  <span className="text-[10px] text-slate-400">PDF / DWG / DXF</span>
                </div>
              </div>
            </div>

            {/* Recent Submitted Requests Feed (PostgreSQL verified) */}
            <div className="rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E293B]">
                  {t.contact.recentTitle}
                </h3>
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 tabular-nums">
                  {requests.length}
                </span>
              </div>
              {requests.length === 0 ? (
                <p className="p-5 text-xs text-slate-500 text-center">
                  {t.contact.recentEmpty}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
                  {requests.slice(0, 8).map((req) => (
                    <div key={req.id} className="p-4 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-[#0284C7]">
                          {req.reference}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                          {t.contact.statusLabels[req.status] ?? req.status}
                        </span>
                      </div>
                      <p className="font-bold text-[#1E293B]">
                        {req.fullName}
                        {req.company ? ` — ${req.company}` : ""}
                      </p>
                      <p className="text-slate-500">
                        {t.contact.serviceOptions[req.serviceType] ??
                          req.serviceType}
                        {req.linkedQuoteRef ? ` • ${req.linkedQuoteRef}` : ""}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-400">
                        <span>{formatDate(req.createdAt, lang)}</span>
                        {req.attachmentStoredName && (
                          <a
                            href={`/api/uploads/${req.attachmentStoredName}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:underline truncate max-w-[170px]"
                          >
                            <Download className="w-3 h-3 shrink-0" />
                            <span className="truncate">
                              {req.attachmentOriginalName}
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
