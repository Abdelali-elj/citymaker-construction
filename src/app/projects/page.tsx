import React, { Suspense } from "react";
import { listProjects } from "@/lib/static-store";
import { ProjectsView } from "@/components/ProjectsView";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = listProjects();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] p-12 text-center text-slate-500">
          Loading portfolio...
        </div>
      }
    >
      <ProjectsView initialProjects={projects} />
    </Suspense>
  );
}
