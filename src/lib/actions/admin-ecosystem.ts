"use server";

import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth/admin";
import { newId, readStore, slugify, splitList, writeStore } from "@/lib/data/store";
import type {
  Artist,
  Builder,
  CommunityMember,
  EntityType,
  Event,
  EcosystemStore,
  Project,
  ProjectCategory,
  ProjectStage,
} from "@/lib/types";

async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}

function revalidateAll() {
  revalidatePath("/admin");
  revalidatePath("/projects");
  revalidatePath("/builders");
  revalidatePath("/creators");
  revalidatePath("/community");
  revalidatePath("/events");
  revalidatePath("/api/ecosystem");
}

export async function getAdminStore(): Promise<EcosystemStore> {
  await requireAdmin();
  return readStore();
}

export async function addProject(form: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const name = String(form.get("name") || "").trim();
  const description = String(form.get("description") || "").trim();
  if (!name || !description) return { ok: false, error: "Name and description are required" };

  const store = await readStore();
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let n = 1;
  while (store.projects.some((p) => p.slug === slug)) slug = `${baseSlug}-${n++}`;

  const project: Project = {
    id: newId("proj"),
    name,
    slug,
    description,
    category: (form.get("category") as ProjectCategory) || "Infra",
    stage: (form.get("stage") as ProjectStage) || "Early",
    tags: splitList(String(form.get("tags") || "")),
    website: String(form.get("website") || "").trim() || undefined,
    twitter: String(form.get("twitter") || "").trim() || undefined,
    status: "active",
    upvotes: 0,
    featured: form.get("featured") === "on",
    created_at: new Date().toISOString().slice(0, 10),
  };

  store.projects = [project, ...store.projects];
  await writeStore(store);
  revalidateAll();
  return { ok: true };
}

export async function addBuilder(form: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const username = String(form.get("username") || "").trim();
  if (!username) return { ok: false, error: "Username is required" };

  const store = await readStore();
  const builder: Builder = {
    id: newId("builder"),
    user_id: newId("user"),
    username,
    skills: splitList(String(form.get("skills") || "")),
    contributions_count: 0,
    linked_projects: splitList(String(form.get("linked_projects") || "")),
    twitter: String(form.get("twitter") || "").trim() || undefined,
    github: String(form.get("github") || "").trim() || undefined,
    rank_score: Number(form.get("rank_score") || 0) || 0,
  };

  store.builders = [builder, ...store.builders];
  await writeStore(store);
  revalidateAll();
  return { ok: true };
}

export async function addCreator(form: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const username = String(form.get("username") || "").trim();
  if (!username) return { ok: false, error: "Username is required" };

  const store = await readStore();
  const artist: Artist = {
    id: newId("creator"),
    username,
    specialty: splitList(String(form.get("specialty") || "")),
    portfolio_preview: String(form.get("portfolio_preview") || "").trim() || undefined,
    featured_work: String(form.get("featured_work") || "").trim() || undefined,
    twitter: String(form.get("twitter") || "").trim() || undefined,
    website: String(form.get("website") || "").trim() || undefined,
  };

  store.artists = [artist, ...store.artists];
  await writeStore(store);
  revalidateAll();
  return { ok: true };
}

export async function addCommunityMember(
  form: FormData
): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const username = String(form.get("username") || "").trim();
  if (!username) return { ok: false, error: "Username is required" };

  const store = await readStore();
  const member: CommunityMember = {
    id: newId("community"),
    username,
    skills: splitList(String(form.get("skills") || "")),
    active_projects: splitList(String(form.get("active_projects") || "")),
    role: (form.get("role") as CommunityMember["role"]) || "Builder",
    bio: String(form.get("bio") || "").trim() || undefined,
  };

  store.communityMembers = [member, ...store.communityMembers];
  await writeStore(store);
  revalidateAll();
  return { ok: true };
}

export async function addEvent(form: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const title = String(form.get("title") || "").trim();
  const description = String(form.get("description") || "").trim();
  if (!title || !description) return { ok: false, error: "Title and description are required" };

  const store = await readStore();
  const event: Event = {
    id: newId("event"),
    title,
    type: (form.get("type") as Event["type"]) || "Meetup",
    date: String(form.get("date") || "").trim() || new Date().toISOString().slice(0, 10),
    description,
    registration_url: String(form.get("registration_url") || "").trim() || "#",
    location: String(form.get("location") || "").trim() || undefined,
  };

  store.events = [event, ...store.events];
  await writeStore(store);
  revalidateAll();
  return { ok: true };
}

export async function deleteEntity(
  entityType: EntityType,
  id: string
): Promise<{ ok: boolean }> {
  await requireAdmin();
  const store = await readStore();

  switch (entityType) {
    case "project":
      store.projects = store.projects.filter((p) => p.id !== id);
      break;
    case "builder":
      store.builders = store.builders.filter((b) => b.id !== id);
      break;
    case "creator":
      store.artists = store.artists.filter((a) => a.id !== id);
      break;
    case "community":
      store.communityMembers = store.communityMembers.filter((m) => m.id !== id);
      break;
    case "event":
      store.events = store.events.filter((e) => e.id !== id);
      break;
  }

  await writeStore(store);
  revalidateAll();
  return { ok: true };
}
