"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DICTIONARIES, type Dictionary } from "@/lib/i18n";
import type { BpuItemDTO, CurrencyCode, LangCode } from "@/lib/types";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastMessage {
  id: number;
  text: string;
  variant: "success" | "error" | "info";
}

interface AppContextValue {
  lang: LangCode;
  dir: "ltr" | "rtl";
  setLang: (lang: LangCode) => void;
  t: Dictionary;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  queuedBpuItems: BpuItemDTO[];
  queueBpuItemForEstimator: (item: BpuItemDTO) => void;
  consumeQueuedBpuItems: () => BpuItemDTO[];
  notify: (text: string, variant?: "success" | "error" | "info") => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_STORAGE_KEY = "citymaker_lang_v1";
const CURRENCY_STORAGE_KEY = "citymaker_currency_v1";
const QUEUE_STORAGE_KEY = "citymaker_bpu_queue_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("fr");
  const [currency, setCurrencyState] = useState<CurrencyCode>("MAD");
  const [queuedBpuItems, setQueuedBpuItems] = useState<BpuItemDTO[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
        if (savedLang === "fr" || savedLang === "ar" || savedLang === "en") {
          setLangState(savedLang);
        }
        const savedCurr = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
        if (savedCurr === "MAD" || savedCurr === "EUR" || savedCurr === "USD") {
          setCurrencyState(savedCurr);
        }
        const savedQueue = window.localStorage.getItem(QUEUE_STORAGE_KEY);
        if (savedQueue) {
          const parsed = JSON.parse(savedQueue);
          if (Array.isArray(parsed)) setQueuedBpuItems(parsed);
        }
      } catch {
        // Ignore storage access errors in private mode
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    if (hydrated) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Ignore
      }
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (hydrated) {
      try {
        window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
      } catch {
        // Ignore
      }
    }
  }, [currency, hydrated]);

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
  }, []);

  const queueBpuItemForEstimator = useCallback((item: BpuItemDTO) => {
    setQueuedBpuItems((prev) => {
      const exists = prev.some((x) => x.code === item.code);
      const next = exists ? prev : [...prev, item];
      try {
        window.localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const consumeQueuedBpuItems = useCallback(() => {
    let items: BpuItemDTO[] = [];
    setQueuedBpuItems((prev) => {
      items = prev;
      return [];
    });
    try {
      const raw = window.localStorage.getItem(QUEUE_STORAGE_KEY);
      if (raw && items.length === 0) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) items = parsed;
      }
      window.localStorage.removeItem(QUEUE_STORAGE_KEY);
    } catch {
      // Ignore
    }
    return items;
  }, []);

  const notify = useCallback(
    (text: string, variant: "success" | "error" | "info" = "success") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-3), { id, text, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    []
  );

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      t: DICTIONARIES[lang],
      currency,
      setCurrency,
      queuedBpuItems,
      queueBpuItemForEstimator,
      consumeQueuedBpuItems,
      notify,
    }),
    [
      lang,
      setLang,
      currency,
      setCurrency,
      queuedBpuItems,
      queueBpuItemForEstimator,
      consumeQueuedBpuItems,
      notify,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="no-print fixed bottom-5 end-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg text-sm font-medium transition-all ${
              toast.variant === "success"
                ? "bg-[#1E293B] border-amber-500/60 text-white"
                : toast.variant === "error"
                ? "bg-red-950 border-red-500/70 text-red-50"
                : "bg-sky-950 border-sky-400/60 text-sky-50"
            }`}
          >
            {toast.variant === "success" && (
              <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            )}
            {toast.variant === "error" && (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            )}
            {toast.variant === "info" && (
              <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            )}
            <span className="flex-1 leading-snug">{toast.text}</span>
            <button
              type="button"
              onClick={() =>
                setToasts((prev) => prev.filter((item) => item.id !== toast.id))
              }
              className="text-slate-400 hover:text-white shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
