"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/home/hero-visual";
import { SplitText } from "@/components/effects/split-text";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow" aria-hidden />
      <div className="safe-px relative z-10 mx-auto grid min-h-[min(72vh,680px)] w-full min-w-0 max-w-[1400px] grid-cols-1 items-center gap-10 px-4 pb-20 pt-20 sm:min-h-[min(80vh,800px)] sm:gap-12 sm:px-6 sm:pb-24 sm:pt-24 md:px-8 lg:min-h-[min(88vh,900px)] lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:max-w-xl"
        >
          <motion.h1
            variants={staggerItem}
            className="font-display text-[clamp(2.25rem,7vw,4.25rem)] font-bold leading-[1.08] tracking-tight"
          >
            <SplitText delay={0.1}>Where   NEAR</SplitText>
            <br />
            <span className="gradient-text">
              <SplitText delay={0.35} by="char">
                comes alive
              </SplitText>
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg"
          >
            Edutainment, talent, and culture for the NEAR ecosystem. Your fun-first
            home for creators, communities, and Web3 discovery.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button asChild size="lg" variant="brand" className="w-full sm:w-auto">
              <Link href="/projects">
                Explore ecosystem
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a
                href="https://www.tiktok.com/@nearfunhub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="h-4 w-4" />
                Watch on TikTok
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <div className="min-w-0 lg:flex lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
