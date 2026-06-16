"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  addBuilder,
  addCommunityMember,
  addCreator,
  addEvent,
  addProject,
} from "@/lib/actions/admin-ecosystem";

const selectClass =
  "flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function FormMessage({ message }: { message: string }) {
  if (!message) return null;
  const isError = message.toLowerCase().includes("required") || message.includes("Invalid");
  return (
    <p className={`text-sm ${isError ? "text-destructive" : "text-near-green"}`}>
      {message}
    </p>
  );
}

function EntityForm({
  action,
  children,
  label,
}: {
  action: (form: FormData) => Promise<{ ok: boolean; error?: string }>;
  children: React.ReactNode;
  label: string;
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="near-card space-y-4 rounded-xl p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
          const result = await action(fd);
          setMessage(result.ok ? `${label} added successfully` : result.error || "Failed");
          if (result.ok) {
            e.currentTarget.reset();
            router.refresh();
          }
        });
      }}
    >
      {children}
      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" variant="brand" disabled={pending}>
          {pending ? "Saving…" : `Add ${label}`}
        </Button>
        <FormMessage message={message} />
      </div>
    </form>
  );
}

export function AddEntityForms() {
  return (
    <Tabs defaultValue="project">
      <TabsList className="mb-6">
        <TabsTrigger value="project">Projects</TabsTrigger>
        <TabsTrigger value="builder">Builders</TabsTrigger>
        <TabsTrigger value="creator">Creators</TabsTrigger>
        <TabsTrigger value="community">Community</TabsTrigger>
        <TabsTrigger value="event">Events</TabsTrigger>
      </TabsList>

      <TabsContent value="project">
        <EntityForm action={addProject} label="Project">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-name">Name *</Label>
              <Input id="p-name" name="name" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-desc">Description *</Label>
              <Textarea id="p-desc" name="description" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-category">Category</Label>
              <select id="p-category" name="category" defaultValue="Infra" className={selectClass}>
                {["DeFi", "AI", "Gaming", "NFTs", "Infra", "Social", "Memecoins"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-stage">Stage</Label>
              <select id="p-stage" name="stage" defaultValue="Early" className={selectClass}>
                {["Early", "Live", "Scaling"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-website">Website</Label>
              <Input id="p-website" name="website" type="url" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-twitter">Twitter</Label>
              <Input id="p-twitter" name="twitter" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-tags">Tags (comma-separated)</Label>
              <Input id="p-tags" name="tags" placeholder="DeFi, NEAR" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" className="rounded border-border" />
              Featured project
            </label>
          </div>
        </EntityForm>
      </TabsContent>

      <TabsContent value="builder">
        <EntityForm action={addBuilder} label="Builder">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-username">Username *</Label>
              <Input id="b-username" name="username" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-skills">Skills (comma-separated)</Label>
              <Input id="b-skills" name="skills" placeholder="Rust, React, Smart contracts" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-twitter">Twitter</Label>
              <Input id="b-twitter" name="twitter" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-github">GitHub</Label>
              <Input id="b-github" name="github" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-projects">Linked projects</Label>
              <Input id="b-projects" name="linked_projects" placeholder="project-a, project-b" />
            </div>
          </div>
        </EntityForm>
      </TabsContent>

      <TabsContent value="creator">
        <EntityForm action={addCreator} label="Creator">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-username">Username *</Label>
              <Input id="c-username" name="username" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-specialty">Specialty (comma-separated)</Label>
              <Input id="c-specialty" name="specialty" placeholder="NFT art, Memes, Video" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-twitter">Twitter</Label>
              <Input id="c-twitter" name="twitter" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-website">Website</Label>
              <Input id="c-website" name="website" type="url" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-portfolio">Portfolio preview URL</Label>
              <Input id="c-portfolio" name="portfolio_preview" type="url" />
            </div>
          </div>
        </EntityForm>
      </TabsContent>

      <TabsContent value="community">
        <EntityForm action={addCommunityMember} label="Community member">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="m-username">Username *</Label>
              <Input id="m-username" name="username" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-role">Role</Label>
              <select id="m-role" name="role" defaultValue="Builder" className={selectClass}>
                {["Builder", "DevRel", "Founder", "Creator"].map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-skills">Skills</Label>
              <Input id="m-skills" name="skills" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="m-bio">Bio</Label>
              <Textarea id="m-bio" name="bio" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="m-projects">Active projects</Label>
              <Input id="m-projects" name="active_projects" />
            </div>
          </div>
        </EntityForm>
      </TabsContent>

      <TabsContent value="event">
        <EntityForm action={addEvent} label="Event">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="e-title">Title *</Label>
              <Input id="e-title" name="title" required />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="e-desc">Description *</Label>
              <Textarea id="e-desc" name="description" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="e-type">Type</Label>
              <select id="e-type" name="type" defaultValue="Meetup" className={selectClass}>
                {["Hackathon", "Twitter Space", "Meetup", "Workshop"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="e-date">Date</Label>
              <Input id="e-date" name="date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="e-reg">Registration URL</Label>
              <Input id="e-reg" name="registration_url" type="url" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="e-loc">Location</Label>
              <Input id="e-loc" name="location" />
            </div>
          </div>
        </EntityForm>
      </TabsContent>
    </Tabs>
  );
}
