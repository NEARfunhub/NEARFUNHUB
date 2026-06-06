"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";
import { ease } from "@/lib/motion";

const stack = [
  {
    title: "Edutainment",
    desc: "Explain chain abstraction, AI, privacy, and intents through content people actually want to watch and share.",
    href: "https://x.com/Nearfunhub",
    cta: "Learn on X",
    external: true,
  },
  {
    title: "Talent discovery",
    desc: "Spotlight developers, designers, writers, animators, meme creators, and UGC voices across the ecosystem.",
    href: "/builders",
    cta: "Coming soon",
    external: false,
  },
  {
    title: "Creator contests",
    desc: "Designers, video editors, AI creators, and artists showcase ads, talking heads, NFTs, and short films.",
    href: "/artists",
    cta: "Coming soon",
    external: false,
  },
  {
    title: "Community culture",
    desc: "Meme battles, social challenges, spotlights, and campaigns: participation, not just scrolling.",
    href: "/community",
    cta: "Coming soon",
    external: false,
  },
  {
    title: "STREAK, coming soon",
    desc: "Daily check-ins with optional NEAR stakes, challenge pools, and leaderboards to keep the community active every day.",
    href: "/projects",
    cta: "Coming soon",
    external: false,
  },
  {
    title: "Discovery hub",
    desc: "Projects, builders, artists, communities, and events in one map, your gateway into the NEAR ecosystem.",
    href: "/projects",
    cta: "Coming soon",
    external: false,
  },
];

export function BentoFeatures() {
  return (
    <AnimatedSection className="border-t border-border py-16 sm:py-24 lg:py-32">
      <PageContainer>
        <div className="max-w-3xl">
          <p className="near-section-label">The NearFunHub stack</p>
          <h2 className="font-display mt-4 text-[clamp(1.5rem,5vw,3rem)] font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Culture, talent, and discovery in one place
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:mt-5 sm:text-lg">
            Inspired by how{" "}
            <a
              href="https://www.near.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline-offset-4 hover:underline"
            >
              NEAR
            </a>{" "}
            presents its stack, we layer edutainment and community on top of the
            chain you already love.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.45, ease }}
              className="near-card group flex min-h-[180px] flex-col justify-between bg-card p-6 sm:min-h-[220px] sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-near-green transition-opacity group-hover:opacity-80"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-near-green transition-opacity group-hover:opacity-80"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}
