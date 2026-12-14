import React, { Suspense } from "react";
import { listBpuItems, listQuotes } from "@/lib/static-store";
import { EstimatorView } from "@/components/EstimatorView";

export const dynamic = "force-dynamic";

export default async function EstimatorPage() {
  const bpuItems = listBpuItems();
  const quotes = listQuotes(30);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] p-12 text-center text-slate-500">
          Loading CityMaker Estimator...
        </div>
      }
    >
      <EstimatorView initialBpuItems={bpuItems} initialQuotes={quotes} />
    </Suspense>
  );
}
