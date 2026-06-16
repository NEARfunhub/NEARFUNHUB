export type ProjectCategory =
  | "DeFi"
  | "AI"
  | "Gaming"
  | "NFTs"
  | "Infra"
  | "Social"
  | "Memecoins";

export type ProjectStage = "Early" | "Live" | "Scaling";

export type JobCategory =
  | "Engineering"
  | "Design"
  | "Community"
  | "Marketing";

export type EventType =
  | "Hackathon"
  | "Twitter Space"
  | "Meetup"
  | "Workshop";

export type CommunityRole =
  | "Builder"
  | "DevRel"
  | "Founder"
  | "Creator";

export interface User {
  id: string;
  wallet_address?: string;
  email?: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo_url?: string;
  category: ProjectCategory;
  stage: ProjectStage;
  tags: string[];
  website?: string;
  twitter?: string;
  status: "active" | "beta" | "archived";
  upvotes: number;
  featured: boolean;
  created_at: string;
}

export interface Builder {
  id: string;
  user_id: string;
  username: string;
  avatar_url?: string;
  skills: string[];
  contributions_count: number;
  linked_projects: string[];
  twitter?: string;
  github?: string;
  rank_score: number;
  weekly_rank?: number;
}

export interface Artist {
  id: string;
  username: string;
  avatar_url?: string;
  specialty: string[];
  portfolio_preview?: string;
  featured_work?: string;
  twitter?: string;
  website?: string;
}

export interface CommunityMember {
  id: string;
  username: string;
  avatar_url?: string;
  skills: string[];
  active_projects: string[];
  role: CommunityRole;
  bio?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  role_type: "Remote" | "Full-time" | "Contract";
  category: JobCategory;
  skills: string[];
  description: string;
  apply_url: string;
  posted_at: string;
}

export interface Event {
  id: string;
  title: string;
  type: EventType;
  date: string;
  description: string;
  registration_url: string;
  location?: string;
}

export interface Contribution {
  id: string;
  user_id: string;
  project_id: string;
  type: string;
  created_at: string;
}

export interface Bookmark {
  user_id: string;
  project_id: string;
}

export type EntityType =
  | "project"
  | "builder"
  | "creator"
  | "community"
  | "event";

export interface EcosystemStore {
  projects: Project[];
  builders: Builder[];
  artists: Artist[];
  communityMembers: CommunityMember[];
  events: Event[];
}
