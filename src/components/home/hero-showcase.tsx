"use client";

import { motion } from "framer-motion";
import { Calendar, Users, Zap } from "lucide-react";
import { GradientBorder } from "@/components/ui/gradient-border";
import { Badge } from "@/components/ui/badge";
import { ease } from "@/lib/motion";

export function HeroShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: 0.4, duration: 0.9, ease }}
      className="relative mx-auto mt-16 max-w-5xl perspective-[1200px] lg:mt-20"
    >
      <div className="absolute -inset-4 rounded-3xl bg-brand-glow blur-3xl" />

      <GradientBorder glow className="relative shadow-premium">
        <div className="overflow-hidden rounded-[calc(1rem-1px)]">
          <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-near-green/80" />
            </div>
            <span className="mx-auto text-xs font-medium text-muted-foreground">
              nearfunhub ecosystem dashboard
            </span>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
            <motion.div
              className="col-span-2 rounded-xl border border-white/10 bg-[#111111] p-5 sm:col-span-1"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-2 text-near-green">
                <Zap className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Projects
                </span>
              </div>
              <p className="font-display mt-3 text-xl font-semibold tracking-tight text-muted-foreground">
                Coming soon
              </p>
              <div className="mt-4 flex gap-2">
                {["DeFi", "AI", "Gaming"].map((tag) => (
                  <Badge key={tag} variant="near" className="text-[10px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="rounded-xl border border-border/60 bg-card p-5"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="flex items-center gap-2 text-near-green">
                <Calendar className="h-4 w-4" />
                <span className="text-xs font-medium">Events</span>
              </div>
              <p className="font-display mt-3 text-lg font-semibold text-muted-foreground">
                Coming soon
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Hackathons, meetups, and workshops on the way.
              </p>
            </motion.div>

            <motion.div
              className="rounded-xl border border-white/10 bg-[#111111] p-5 sm:col-span-2"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-near-green" />
                <span className="text-sm font-medium">Builders & community</span>
              </div>
              <p className="font-display mt-2 text-xl font-semibold text-muted-foreground">
                Coming soon
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Talent discovery and community profiles are on the way.
              </p>
            </motion.div>
          </div>
        </div>
      </GradientBorder>

      <motion.div
        className="absolute -right-4 top-1/4 hidden rounded-xl border border-border/80 bg-card/90 px-4 py-3 shadow-premium backdrop-blur-xl lg:block"
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <p className="text-xs text-muted-foreground">Hub status</p>
        <p className="font-display text-lg font-semibold text-near-green">Building</p>
      </motion.div>
    </motion.div>
  );
}
