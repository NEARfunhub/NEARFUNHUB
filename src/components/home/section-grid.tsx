"use client";

import Link from "next/link";
import { ArrowRight, Calendar, FolderKanban, Users } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { PageContainer } from "@/components/layout/page-container";
import { AnimatedSection } from "@/components/layout/animated-section";
import { Spotlight } from "@/components/effects/spotlight";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import { projects } from "@/lib/data/mock";
import { ProjectCard } from "@/components/projects/project-card";

const previews = [
  {
    icon: FolderKanban,
    title: "Projects",
    desc: "Discover apps, protocols, and tools building on NEAR.",
    href: "/projects",
    status: "Launching soon",
  },
  {
    icon: Users,
    title: "Builders",
    desc: "Spotlight developers, designers, and creators in the ecosystem.",
    href: "/builders",
    status: "Launching soon",
  },
  {
    icon: Calendar,
    title: "Community",
    desc: "Groups, campaigns, and culture driving NEAR forward.",
    href: "/community",
    status: "Launching soon",
  },
];

function EcosystemPreview() {
  return (
    <AnimatedSection className="border-t border-border section-py">
      <PageContainer>
        <SectionHeading
          title="Ecosystem preview"
          subtitle="What's next"
          href="/projects"
          linkLabel="View all"
        />
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {previews.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease }}
            >
              <Link href={item.href} className="near-card group block h-full rounded-xl">
                <Spotlight className="flex h-full flex-col rounded-xl p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-near-green transition-colors group-hover:border-near-green/30">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="status-pill text-[0.625rem]">{item.status}</span>
                </div>
                <h3 className="font-display mt-5 text-lg font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-near-green transition-all group-hover:gap-2.5">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </span>
                </Spotlight>
              </Link>
            </motion.div>
          ))}
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}

export function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 6);

  if (featuredProjects.length === 0) {
    return <EcosystemPreview />;
  }

  return (
    <AnimatedSection className="border-t border-border section-py">
      <PageContainer>
        <SectionHeading
          title="Featured NEAR projects"
          subtitle="Ecosystem picks"
          href="/projects"
          linkLabel="View all"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}

export function TopBuilders() {
  return null;
}

export function TrendingCommunities() {
  return null;
}

export function LatestUpdates() {
  return null;
}
