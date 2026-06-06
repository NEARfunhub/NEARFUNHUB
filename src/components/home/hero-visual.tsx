"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Radio, Users, Zap } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

const cardClass = "glass-card p-4";

export function HeroVisual() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[460px] lg:ml-auto"
    >
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        <motion.div variants={staggerItem} className={cn(cardClass)}>
          <div className="flex items-center gap-2 text-near-green">
            <Radio className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Live now</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Edutainment & culture on social
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="https://x.com/Nearfunhub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs transition-colors hover:border-white/25 hover:bg-white/5"
            >
              X <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="https://www.tiktok.com/@nearfunhub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs transition-colors hover:border-white/25 hover:bg-white/5"
            >
              TikTok <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={staggerItem}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className={cn(cardClass)}
        >
          <div className="flex items-center gap-2 text-near-green">
            <Zap className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Projects</span>
          </div>
          <p className="font-display mt-2 text-lg font-medium tracking-tight text-muted-foreground">
            Coming soon
          </p>
          <Link
            href="/projects"
            className="mt-2 inline-flex items-center gap-1 text-sm text-near-green transition-opacity hover:opacity-80"
          >
            Learn more <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerItem}
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className={cn(cardClass)}
        >
          <div className="flex items-center gap-2 text-near-green">
            <Calendar className="h-4 w-4" />
            <span className="text-xs font-medium">Events</span>
          </div>
          <p className="font-display mt-2 text-lg font-medium tracking-tight text-muted-foreground">
            Coming soon
          </p>
          <Link
            href="/events"
            className="mt-2 inline-flex items-center gap-1 text-sm text-near-green transition-opacity hover:opacity-80"
          >
            Learn more <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerItem}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className={cn(cardClass)}
        >
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-near-green" />
            <span className="text-sm font-medium">Builders & community</span>
          </div>
          <p className="font-display mt-2 text-lg font-medium tracking-tight text-muted-foreground">
            Coming soon
          </p>
          <Link
            href="/builders"
            className="mt-2 inline-flex items-center gap-1 text-sm text-near-green transition-opacity hover:opacity-80"
          >
            Learn more <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={staggerItem}
        className="mt-5 flex flex-wrap justify-end gap-2"
      >
        {["Memes", "Contests", "UGC", "STREAK soon", "Edutainment"].map((tag) => (
          <span
            key={tag}
            className="glass-card rounded-full px-3 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
