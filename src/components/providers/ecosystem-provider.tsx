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

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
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
  refresh: () => Promise<void>;
}

const EcosystemContext = React.createContext<EcosystemContextValue | null>(null);

export function EcosystemProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = React.useState<Project[]>(seedProjects);
  const [builders, setBuilders] = React.useState<Builder[]>(seedBuilders);
  const [artists, setArtists] = React.useState<Artist[]>(seedArtists);
  const [communityMembers, setCommunityMembers] =
    React.useState<CommunityMember[]>(seedCommunity);
  const [events, setEvents] = React.useState<Event[]>(seedEvents);
  const [isReady, setIsReady] = React.useState(false);

  const refresh = React.useCallback(async () => {
    try {
      const res = await fetch("/api/ecosystem");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects ?? seedProjects);
        setBuilders(data.builders ?? seedBuilders);
        setArtists(data.artists ?? seedArtists);
        setCommunityMembers(data.communityMembers ?? seedCommunity);
        setEvents(data.events ?? seedEvents);
      }
    } catch {
      // keep current state
    }
  }, []);

  React.useEffect(() => {
    refresh().finally(() => setIsReady(true));
  }, [refresh]);

  const getProjectBySlug = React.useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects]
  );

  const getProjectById = React.useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  );

  const getBuilderById = React.useCallback(
    (id: string) => builders.find((b) => b.id === id),
    [builders]
  );

  const getArtistById = React.useCallback(
    (id: string) => artists.find((a) => a.id === id),
    [artists]
  );

  const getJobById = React.useCallback(
    (id: string) => seedJobs.find((j) => j.id === id),
    []
  );

  const getEventById = React.useCallback(
    (id: string) => events.find((e) => e.id === id),
    [events]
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
      setProjects((prev) => [project, ...prev]);
      return project;
    },
    [projects]
  );

  const approveProject = React.useCallback((id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "active" as const } : p))
    );
  }, []);

  const rejectProject = React.useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const adjustProjectUpvote = React.useCallback((id: string, delta: number) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, upvotes: Math.max(0, p.upvotes + delta) } : p
      )
    );
  }, []);

  const pendingProjects = projects.filter((p) => p.status === "beta");

  return (
    <EcosystemContext.Provider
      value={{
        projects,
        builders,
        artists,
        communityMembers,
        jobs: seedJobs,
        events,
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
        refresh,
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
