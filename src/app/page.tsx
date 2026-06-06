"use client";

import { Hero } from "@/components/home/hero";
import { EcosystemMarquee } from "@/components/home/ecosystem-marquee";
import { BentoFeatures } from "@/components/home/bento-features";
import { NearQuote } from "@/components/home/near-quote";
import { NearCta } from "@/components/home/near-cta";
import {
  FeaturedProjects,
  TopBuilders,
  TrendingCommunities,
} from "@/components/home/section-grid";
import { PageShell } from "@/components/layout/page-shell";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <EcosystemMarquee />
      <BentoFeatures />
      <FeaturedProjects />
      <NearQuote />
      <TopBuilders />
      <TrendingCommunities />
      <NearCta />
    </PageShell>
  );
}
