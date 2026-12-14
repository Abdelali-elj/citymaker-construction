import React, { Suspense } from "react";
import { listQuoteRequests } from "@/lib/static-store";
import { ContactView } from "@/components/ContactView";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const requests = listQuoteRequests(15);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] p-12 text-center text-slate-500">
          Loading contact desk...
        </div>
      }
    >
      <ContactView initialRequests={requests} />
    </Suspense>
  );
}
