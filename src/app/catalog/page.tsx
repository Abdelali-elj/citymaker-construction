import React from "react";
import { listBpuItems } from "@/lib/static-store";
import { CatalogView } from "@/components/CatalogView";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const items = listBpuItems();

  return <CatalogView initialItems={items} />;
}
