import React from "react";
import { notFound } from "next/navigation";
import { getQuoteByIdOrRef } from "@/lib/static-store";
import { QuoteDetailClient } from "@/components/QuoteDetailClient";

export const dynamic = "force-dynamic";

export default async function QuoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quote = getQuoteByIdOrRef(id);

  if (!quote) {
    notFound();
  }

  return <QuoteDetailClient quote={quote} />;
}
