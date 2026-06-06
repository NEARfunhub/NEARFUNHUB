"use client";

import { useRouter } from "next/navigation";
import { ExternalLink, Share2, ChevronUp, Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import { Card3D } from "@/components/ui/card-3d";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ease } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";
import { useEcosystem } from "@/components/providers/ecosystem-provider";
import { useRequireAuth } from "@/hooks/use-require-auth";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const stageVariant: Record<string, "success" | "warning" | "near"> = {
  Scaling: "success",
  Live: "near",
  Early: "warning",
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const router = useRouter();
  const { bookmarks, toggleBookmark, upvotedProjects, toggleUpvote } = useAuth();
  const { adjustProjectUpvote } = useEcosystem();
  const { requireAuth } = useRequireAuth();
  const isBookmarked = bookmarks.includes(project.id);
  const isUpvoted = upvotedProjects.includes(project.id);

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(() => {
      const wasUpvoted = upvotedProjects.includes(project.id);
      toggleUpvote(project.id);
      adjustProjectUpvote(project.id, wasUpvoted ? -1 : 1);
    });
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(() => toggleBookmark(project.id));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.45, ease }}
    >
      <Card3D className="h-full rounded-xl">
      <Card
        className="card-premium-accent group relative flex h-full cursor-pointer flex-col overflow-hidden"
        onClick={() => router.push(`/projects/${project.slug}`)}
        role="link"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") router.push(`/projects/${project.slug}`);
        }}
      >
        <CardHeader className="flex flex-row items-start gap-4 pb-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-base font-medium text-foreground">
            {project.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate transition-colors group-hover:text-near-green">
              {project.name}
            </CardTitle>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge variant="near">{project.category}</Badge>
              <Badge variant={stageVariant[project.stage] ?? "outline"}>
                {project.stage}
              </Badge>
              {project.status === "beta" && (
                <Badge variant="warning">Pending</Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col pt-0">
          <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <div
            className="mt-4 flex items-center justify-between border-t border-border/60 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex gap-1">
              {project.website && (
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {project.twitter && (
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a
                    href={project.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Social"
                  >
                    <Share2 className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
            <div className="flex items-center gap-0.5">
              <Button
                variant="ghost"
                size="sm"
                className={cn("h-8 gap-1", isUpvoted && "text-near-green")}
                onClick={handleUpvote}
              >
                <ChevronUp className="h-4 w-4" />
                {project.upvotes}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={cn("h-8 w-8", isBookmarked && "text-foreground")}
                onClick={handleBookmark}
                aria-label="Bookmark"
              >
                <Bookmark
                  className={cn("h-4 w-4", isBookmarked && "fill-current")}
                />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      </Card3D>
    </motion.article>
  );
}
