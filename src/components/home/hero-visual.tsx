"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Radio, Users, Zap } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

const cards = [
  {
    icon: Radio,
    label: "Live now",
    title: "Edutainment & culture",
    desc: "Content people actually watch",
    href: "https://x.com/Nearfunhub",
    external: true,
    live: true,
  },
  {
    icon: Zap,
    label: "Projects",
    title: "Ecosystem directory",
    desc: "Discover what's building on NEAR",
    href: "/projects",
    external: false,
    live: false,
  },
  {
    icon: Calendar,
    label: "Events",
    title: "Hackathons & meetups",
    desc: "Stay in the loop",
    href: "/events",
    external: false,
    live: false,
  },
  {
    icon: Users,
    label: "Community",
    title: "Builders & creators",
    desc: "Talent discovery hub",
    href: "/builders",
    external: false,
    live: false,
  },
];

const tags = ["Memes", "Contests", "UGC", "Edutainment"];

export function HeroVisual() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[480px] lg:ml-auto"
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {cards.map((card) => (
          <motion.div
            key={card.label}
            variants={staggerItem}
            className={cn("glass-card group p-4 sm:p-5", card.live && "border-near-green/20")}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-near-green">
                <card.icon className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  {card.label}
                </span>
              </div>
              {!card.live && <span className="status-pill text-[0.625rem]">Soon</span>}
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">{card.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {card.desc}
            </p>
            {card.external ? (
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-near-green opacity-0 transition-opacity group-hover:opacity-100"
              >
                Open <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <Link
                href={card.href}
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-near-green opacity-0 transition-opacity group-hover:opacity-100"
              >
                Explore <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div variants={staggerItem} className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
