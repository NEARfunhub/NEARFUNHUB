"use client";

import { SectionHeading } from "@/components/layout/section-heading";
import { PageContainer } from "@/components/layout/page-container";
import { ComingSoon } from "@/components/layout/coming-soon";
import { AnimatedSection } from "@/components/layout/animated-section";

export function FeaturedProjects() {
  return (
    <AnimatedSection className="border-t border-border py-14 sm:py-20 lg:py-24">
      <PageContainer>
        <SectionHeading title="Featured Projects" subtitle="Spotlight" href="/projects" />
        <ComingSoon
          compact
          description="The NEAR project directory is coming soon."
          actionLabel="Follow on X"
          actionHref="https://x.com/Nearfunhub"
        />
      </PageContainer>
    </AnimatedSection>
  );
}

export function TopBuilders() {
  return (
    <AnimatedSection
      as="section"
      delay={0.05}
      className="border-t border-border bg-card/30 py-14 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <SectionHeading title="Top Builders" subtitle="Leaderboard" href="/builders" linkLabel="View all" />
        <ComingSoon
          compact
          description="Builder leaderboards and talent discovery are coming soon."
          actionLabel="Follow on X"
          actionHref="https://x.com/Nearfunhub"
        />
      </PageContainer>
    </AnimatedSection>
  );
}

export function TrendingCommunities() {
  return (
    <AnimatedSection className="border-t border-border py-14 sm:py-20 lg:py-24">
      <PageContainer>
        <SectionHeading title="Trending Communities" href="/community" linkLabel="Explore" />
        <ComingSoon
          compact
          description="Community groups and member directories are coming soon."
          actionLabel="Join on X"
          actionHref="https://x.com/Nearfunhub"
        />
      </PageContainer>
    </AnimatedSection>
  );
}

export function LatestUpdates() {
  return (
    <AnimatedSection
      as="section"
      delay={0.08}
      className="border-t border-border/40 bg-muted/20 py-14 sm:py-16"
    >
      <PageContainer>
        <SectionHeading title="Latest Updates" />
        <ComingSoon compact description="Ecosystem news and updates are coming soon." />
      </PageContainer>
    </AnimatedSection>
  );
}
