"use client";

import { BookOpen, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";
import { Spotlight } from "@/components/effects/spotlight";
import { ease } from "@/lib/motion";

const pillars = [
  {
    icon: BookOpen,
    title: "Edutainment first",
    desc: "NEAR topics like chain abstraction, AI, intents, and privacy, explained in threads and videos people actually share, not lecture slides.",
  },
  {
    icon: Sparkles,
    title: "Creators get seen",
    desc: "Meme makers, designers, editors, writers, and AI creators deserve a spotlight, not only developers with GitHub repos.",
  },
  {
    icon: Users,
    title: "Culture that stays",
    desc: "Meme battles, contests, challenges, and daily participation give people a reason to return, not only show up for one hackathon.",
  },
];

export function HomeMission() {
  return (
    <AnimatedSection className="section-py-lg">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="max-w-xl">
            <p className="near-section-label">Why we exist</p>
            <h2 className="font-display mt-4 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-tight">
              NEAR has great tech. We add the human layer.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Most ecosystem content is built for developers. NearFunHub is the
              fun-first entry point where curious people learn, creators get
              discovered, and community culture actually lives.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              If NEAR Legion answers &ldquo;how do I build?&rdquo;, NearFunHub
              answers &ldquo;why should I care?&rdquo; and &ldquo;why is it fun
              to be here?&rdquo;
            </p>
          </div>

          <div className="grid gap-4">
            {pillars.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.45, ease }}
                className="near-card rounded-xl"
              >
                <Spotlight className="flex gap-4 rounded-xl p-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-foreground">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold tracking-tight sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </Spotlight>
              </motion.div>
            ))}
          </div>
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}
