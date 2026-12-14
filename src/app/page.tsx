import React from "react";
import { listBpuItems, listProjects } from "@/lib/static-store";
import { HomeView } from "@/components/HomeView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredProjects = listProjects({ featured: true }).slice(0, 3);
  const sampleMaterials = listBpuItems({ category: "materials" }).slice(0, 6);

  return (
    <HomeView
      featuredProjects={featuredProjects}
      sampleMaterials={sampleMaterials}
    />
  );
}
