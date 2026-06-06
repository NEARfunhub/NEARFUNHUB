"use client";

import { useRouter } from "next/navigation";
import { Code2, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { Card3D } from "@/components/ui/card-3d";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ease } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Builder } from "@/lib/types";

interface BuilderCardProps {
  builder: Builder;
  rank?: number;
  index?: number;
}

export function BuilderCard({ builder, rank, index = 0 }: BuilderCardProps) {
  const router = useRouter();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.45, ease }}
    >
      <Card3D className="h-full rounded-xl">
      <Card
        className="group h-full cursor-pointer"
        onClick={() => router.push(`/builders/${builder.id}`)}
        role="link"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") router.push(`/builders/${builder.id}`);
        }}
      >
        <CardHeader className="flex flex-row items-center gap-4">
          {rank !== undefined && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {rank}
            </span>
          )}
          <Avatar className="h-11 w-11">
            <AvatarFallback>
              {builder.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold transition-colors group-hover:text-near-green">
              {builder.username}
            </h3>
            <p className="text-sm text-muted-foreground">
              {builder.contributions_count} contributions
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="flex flex-wrap gap-1.5">
            {builder.skills.map((skill) => (
              <Badge key={skill} variant="outline">
                {skill}
              </Badge>
            ))}
          </div>
          {builder.linked_projects.length > 0 && (
            <p className="text-xs text-muted-foreground line-clamp-1">
              {builder.linked_projects.join(" · ")}
            </p>
          )}
          <div
            className="flex gap-1 pt-1"
            onClick={(e) => e.stopPropagation()}
          >
            {builder.twitter && (
              <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                <a href={builder.twitter} target="_blank" rel="noopener noreferrer">
                  <Share2 className="h-4 w-4" />
                </a>
              </Button>
            )}
            {builder.github && (
              <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                <a href={builder.github} target="_blank" rel="noopener noreferrer">
                  <Code2 className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      </Card3D>
    </motion.article>
  );
}
