"use client";

import * as React from "react";
import {
  projects as seedProjects,
  builders as seedBuilders,
  artists as seedArtists,
  communityMembers as seedCommunity,
  jobs as seedJobs,
  events as seedEvents,
  ecosystemUpdates,
  trendingCommunities,
} from "@/lib/data/mock";
import type {
  Artist,
  Builder,
  CommunityMember,
  Event,
  Job,
  Project,
  ProjectCategory,
  ProjectStage,
} from "@/lib/types";

const PROJECTS_KEY = "nearhub_projects";

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function loadProjects(): Project[] {
  return seedProjects;
}

export interface SubmitProjectInput {
  name: string;
  description: string;
  category: ProjectCategory;
  stage: ProjectStage;
  website?: string;
  twitter?: string;
}

interface EcosystemContextValue {
  projects: Project[];
  builders: Builder[];
  artists: Artist[];
  communityMembers: CommunityMember[];
  jobs: Job[];
  events: Event[];
  ecosystemUpdates: typeof ecosystemUpdates;
  trendingCommunities: typeof trendingCommunities;
  getProjectBySlug: (slug: string) => Project | undefined;
  getProjectById: (id: string) => Project | undefined;
  getBuilderById: (id: string) => Builder | undefined;
  getArtistById: (id: string) => Artist | undefined;
  getJobById: (id: string) => Job | undefined;
  getEventById: (id: string) => Event | undefined;
  submitProject: (input: SubmitProjectInput) => Project;
  approveProject: (id: string) => void;
  rejectProject: (id: string) => void;
  adjustProjectUpvote: (id: string, delta: number) => void;
  pendingProjects: Project[];
  isReady: boolean;
}

const EcosystemContext = React.createContext<EcosystemContextValue | null>(null);

export function EcosystemProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = React.useState<Project[]>(seedProjects);
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    setProjects(loadProjects());
    setIsReady(true);
  }, []);

  const persist = React.useCallback((next: Project[]) => {
    setProjects(next);
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(next));
  }, []);

  const getProjectBySlug = React.useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects]
  );

  const getProjectById = React.useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  );

  const getBuilderById = React.useCallback(
    (id: string) => seedBuilders.find((b) => b.id === id),
    []
  );

  const getArtistById = React.useCallback(
    (id: string) => seedArtists.find((a) => a.id === id),
    []
  );

  const getJobById = React.useCallback(
    (id: string) => seedJobs.find((j) => j.id === id),
    []
  );

  const getEventById = React.useCallback(
    (id: string) => seedEvents.find((e) => e.id === id),
    []
  );

  const submitProject = React.useCallback(
    (input: SubmitProjectInput) => {
      const baseSlug = slugify(input.name);
      let slug = baseSlug;
      let n = 1;
      while (projects.some((p) => p.slug === slug)) {
        slug = `${baseSlug}-${n++}`;
      }
      const project: Project = {
        id: `sub-${Date.now()}`,
        name: input.name,
        slug,
        description: input.description,
        category: input.category,
        stage: input.stage,
        tags: [input.category],
        website: input.website,
        twitter: input.twitter,
        status: "beta",
        upvotes: 0,
        featured: false,
        created_at: new Date().toISOString().slice(0, 10),
      };
      const next = [project, ...projects];
      persist(next);
      return project;
    },
    [projects, persist]
  );

  const approveProject = React.useCallback(
    (id: string) => {
      persist(
        projects.map((p) =>
          p.id === id ? { ...p, status: "active" as const } : p
        )
      );
    },
    [projects, persist]
  );

  const rejectProject = React.useCallback(
    (id: string) => {
      persist(projects.filter((p) => p.id !== id));
    },
    [projects, persist]
  );

  const adjustProjectUpvote = React.useCallback(
    (id: string, delta: number) => {
      persist(
        projects.map((p) =>
          p.id === id
            ? { ...p, upvotes: Math.max(0, p.upvotes + delta) }
            : p
        )
      );
    },
    [projects, persist]
  );

  const pendingProjects = projects.filter((p) => p.status === "beta");

  return (
    <EcosystemContext.Provider
      value={{
        projects,
        builders: seedBuilders,
        artists: seedArtists,
        communityMembers: seedCommunity,
        jobs: seedJobs,
        events: seedEvents,
        ecosystemUpdates,
        trendingCommunities,
        getProjectBySlug,
        getProjectById,
        getBuilderById,
        getArtistById,
        getJobById,
        getEventById,
        submitProject,
        approveProject,
        rejectProject,
        adjustProjectUpvote,
        pendingProjects,
        isReady,
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
}

export function useEcosystem() {
  const ctx = React.useContext(EcosystemContext);
  if (!ctx) throw new Error("useEcosystem must be used within EcosystemProvider");
  return ctx;
}
