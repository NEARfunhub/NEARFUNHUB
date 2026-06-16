"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";
import { Spotlight } from "@/components/effects/spotlight";
import { ease } from "@/lib/motion";

const stack = [
  {
    title: "Edutainment",
    desc: "Chain abstraction, AI, and intents explained through content people actually share.",
    href: "https://x.com/Nearfunhub",
    cta: "Watch on X",
    external: true,
    live: true,
  },
  {
    title: "Talent discovery",
    desc: "Developers, designers, writers, and meme creators across the ecosystem.",
    href: "/builders",
    cta: "Explore",
    external: false,
    live: false,
  },
  {
    title: "Creator contests",
    desc: "Designers, editors, and AI creators showcase ads, NFTs, and short films.",
    href: "/creators",
    cta: "Explore",
    external: false,
    live: false,
  },
  {
    title: "Community culture",
    desc: "Meme battles, challenges, and spotlights, participation, not just scrolling.",
    href: "/community",
    cta: "Explore",
    external: false,
    live: false,
  },
  {
    title: "STREAK",
    desc: "Daily check-ins with NEAR stakes, challenge pools, and leaderboards.",
    href: "/projects",
    cta: "Learn more",
    external: false,
    live: false,
  },
  {
    title: "Discovery hub",
    desc: "Projects, builders, creators, and events, your gateway into NEAR.",
    href: "/projects",
    cta: "Explore",
    external: false,
    live: false,
  },
];

export function BentoFeatures() {
  return (
    <AnimatedSection className="border-t border-border section-py-lg">
      <PageContainer>
        <div className="max-w-2xl">
          <p className="near-section-label">The stack</p>
          <h2 className="font-display mt-4 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-tight">
            Culture, talent & discovery
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Everything you need to explore, create, and belong in the NEAR ecosystem.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {stack.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.45, ease }}
              className="near-card group flex min-h-[200px] flex-col justify-between rounded-xl"
            >
              <Spotlight className="flex h-full flex-col justify-between rounded-xl p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                  {item.live ? (
                    <span className="status-pill status-pill--live text-[0.625rem]">
                      Live
                    </span>
                  ) : (
                    <span className="status-pill text-[0.625rem]">Soon</span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-near-green transition-all group-hover:gap-2.5"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-near-green transition-all group-hover:gap-2.5"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}
