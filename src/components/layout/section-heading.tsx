"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

interface SectionHeadingProps {
  title: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  subtitle?: string;
}

export function SectionHeading({
  title,
  href,
  linkLabel = "View all",
  className,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease }}
      className={cn("mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between", className)}
    >
      <div>
        {subtitle && (
          <p className="near-section-label">{subtitle}</p>
        )}
        <h2 className="font-display text-[clamp(1.375rem,4vw,2.25rem)] font-medium tracking-tight sm:text-3xl lg:text-4xl">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/30 px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:border-near-green/30 hover:bg-near-green-muted hover:text-foreground"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      )}
    </motion.div>
  );
}
