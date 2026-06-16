import { promises as fs } from "fs";
import path from "path";
import type { EcosystemStore } from "@/lib/types";

const STORE_PATH = path.join(process.cwd(), "data", "ecosystem-store.json");

const EMPTY_STORE: EcosystemStore = {
  projects: [],
  builders: [],
  artists: [],
  communityMembers: [],
  events: [],
};

export async function readStore(): Promise<EcosystemStore> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    return { ...EMPTY_STORE, ...JSON.parse(raw) } as EcosystemStore;
  } catch {
    await writeStore(EMPTY_STORE);
    return EMPTY_STORE;
  }
}

export async function writeStore(store: EcosystemStore): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function splitList(value: string): string[] {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
