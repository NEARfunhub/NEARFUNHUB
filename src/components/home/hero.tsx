"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/home/hero-visual";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="safe-px relative z-10 mx-auto grid min-h-[min(70vh,640px)] w-full min-w-0 max-w-[1400px] grid-cols-1 items-start gap-8 px-4 pb-16 pt-16 sm:min-h-[min(78vh,760px)] sm:gap-10 sm:px-6 sm:pb-20 sm:pt-20 md:px-8 lg:min-h-[min(88vh,900px)] lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-16 xl:gap-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="min-w-0 max-w-xl lg:col-span-5 lg:max-w-none lg:pr-2 xl:pr-8"
        >
          <motion.p variants={staggerItem} className="near-section-label mb-4 sm:mb-6">
            Built on NEAR Protocol
          </motion.p>

          <motion.h1
            variants={staggerItem}
            className="font-display text-[clamp(2rem,8vw,4.5rem)] font-medium leading-[1.05] tracking-tight text-foreground"
          >
            Where NEAR
            <br />
            comes alive
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg md:text-xl"
          >
            Edutainment, talent, and culture for the NEAR ecosystem, a fun-first
            home for creators, communities, and everyone discovering Web3 on NEAR.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <Button asChild size="lg" variant="brand" className="w-full sm:w-auto">
              <Link href="/projects">
                Explore ecosystem
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a
                href="https://x.com/Nearfunhub"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on X
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <div className="hidden lg:col-span-2 lg:block" aria-hidden />

        <div className="hidden min-w-0 lg:col-span-5 lg:flex lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
