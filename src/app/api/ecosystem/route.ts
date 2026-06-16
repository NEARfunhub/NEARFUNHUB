import { NextResponse } from "next/server";
import { readStore } from "@/lib/data/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    projects: store.projects.filter((p) => p.status === "active"),
    builders: store.builders,
    artists: store.artists,
    communityMembers: store.communityMembers,
    events: store.events,
  });
}
