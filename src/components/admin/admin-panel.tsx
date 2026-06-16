"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { AddEntityForms } from "@/components/admin/add-entity-forms";
import { logoutAdmin } from "@/lib/actions/admin-auth";
import type { EcosystemStore } from "@/lib/types";

export function AdminPanel({ store }: { store: EcosystemStore }) {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="near-section-label">Admin</p>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Ecosystem manager
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={async () => {
            await logoutAdmin();
            router.push("/adminlogin");
            router.refresh();
          }}
        >
          <LogOut className="h-4 w-4" />
          Log out
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: "Projects", count: store.projects.length },
          { label: "Builders", count: store.builders.length },
          { label: "Creators", count: store.artists.length },
          { label: "Community", count: store.communityMembers.length },
          { label: "Events", count: store.events.length },
        ].map((stat) => (
          <div key={stat.label} className="near-card rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-near-green">{stat.count}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="add">
        <TabsList>
          <TabsTrigger value="add">Add listings</TabsTrigger>
          <TabsTrigger value="listings">Current listings</TabsTrigger>
        </TabsList>

        <TabsContent value="add" className="mt-6">
          <AddEntityForms />
        </TabsContent>

        <TabsContent value="listings" className="mt-6">
          <ListingsOverview store={store} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ListingsOverview({ store }: { store: EcosystemStore }) {
  return (
    <div className="space-y-6">
      <ListingSection title="Projects" items={store.projects.map((p) => p.name)} />
      <ListingSection title="Builders" items={store.builders.map((b) => b.username)} />
      <ListingSection title="Creators" items={store.artists.map((a) => a.username)} />
      <ListingSection
        title="Community"
        items={store.communityMembers.map((m) => m.username)}
      />
      <ListingSection title="Events" items={store.events.map((e) => e.title)} />
    </div>
  );
}

function ListingSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="near-card rounded-xl p-5">
      <h4 className="font-display font-bold">{title}</h4>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">None yet</p>
      ) : (
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item}>· {item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
