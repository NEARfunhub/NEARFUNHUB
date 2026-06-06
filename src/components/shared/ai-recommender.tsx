"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GradientBorder } from "@/components/ui/gradient-border";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEcosystem } from "@/components/providers/ecosystem-provider";
import type { ProjectCategory } from "@/lib/types";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

const interests: ProjectCategory[] = [
  "DeFi",
  "AI",
  "Gaming",
  "NFTs",
  "Infra",
  "Social",
  "Memecoins",
];

export function AIRecommender() {
  const { projects } = useEcosystem();
  const [selected, setSelected] = React.useState<ProjectCategory[]>([]);
  const [recommendations, setRecommendations] = React.useState<
    typeof projects
  >([]);

  const generate = () => {
    setRecommendations(
      projects
        .filter((p) => selected.length === 0 || selected.includes(p.category))
        .sort((a, b) => b.upvotes - a.upvotes)
        .slice(0, 3)
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <GradientBorder glow className="shadow-premium">
        <Card className="overflow-hidden border-0 shadow-none">
          <div className="h-px w-full bg-near-green/40" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Sparkles className="h-5 w-5 text-near-green" />
              </motion.span>
              AI Project Recommender
            </CardTitle>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tell us what you care about and get instant, ranked NEAR picks.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <motion.div
              className="flex flex-wrap gap-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {interests.map((interest) => {
                const active = selected.includes(interest);
                return (
                  <motion.button
                    key={interest}
                    type="button"
                    variants={staggerItem}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setSelected((prev) =>
                        active
                          ? prev.filter((i) => i !== interest)
                          : [...prev, interest]
                      )
                    }
                  >
                    <Badge
                      variant={active ? "near" : "outline"}
                      className={cn(
                        "cursor-pointer px-3 py-1",
                        active && "ring-2 ring-near-green/30"
                      )}
                    >
                      {interest}
                    </Badge>
                  </motion.button>
                );
              })}
            </motion.div>
            <Button variant="brand" onClick={generate}>
              Get recommendations
            </Button>
            {recommendations.length > 0 && (
              <motion.ul
                className="space-y-2 border-t border-border pt-5"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                {recommendations.map((p) => (
                  <motion.li key={p.id} variants={staggerItem}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#111111] px-4 py-3.5 text-sm transition-all hover:border-white/20 hover:bg-[#1a1a1a]"
                    >
                      <span className="font-medium">{p.name}</span>
                      <Badge variant="outline">{p.category}</Badge>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </CardContent>
        </Card>
      </GradientBorder>
    </motion.div>
  );
}
