import type {
  Artist,
  Builder,
  CommunityMember,
  Event,
  Job,
  Project,
} from "@/lib/types";

export const projects: Project[] = [];

export const builders: Builder[] = [];

export const artists: Artist[] = [];

export const communityMembers: CommunityMember[] = [];

export const jobs: Job[] = [];

export const events: Event[] = [];

export const ecosystemUpdates: {
  id: string;
  title: string;
  summary: string;
  date: string;
  tag: string;
}[] = [];

export const trendingCommunities: { name: string; members: number; growth: string }[] = [];
