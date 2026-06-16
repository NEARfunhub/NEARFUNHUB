"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/data/mock";

export default function ProjectsPage() {
  const activeProjects = projects
    .filter((project) => project.status === "active")
    .sort((a, b) => b.upvotes - a.upvotes);

  return (
    <PageShell>
      <PageContainer>
        <PageHeader
          title="Projects"
          description="Explore NEAR apps, protocols, communities, creator tools, and culture projects in one organized hub."
        />
        <div className="mb-6 flex flex-wrap gap-2">
          {["DeFi", "AI", "Infra", "NFTs", "Gaming", "Social", "Memecoins"].map(
            (category) => (
              <span
                key={category}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {category}
              </span>
            )
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </PageContainer>
    </PageShell>
  );
}
