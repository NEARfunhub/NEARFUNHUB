"use client";

import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";

export function NearCta() {
  return (
    <AnimatedSection className="border-t border-border section-py-lg">
      <PageContainer>
        <div className="cta-card relative p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="relative z-10 min-w-0 max-w-lg">
            <p className="near-section-label">Join the hub</p>
            <h2 className="font-display mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight">
              Build the culture with us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Follow for edutainment, creator spotlights, and launch updates.
            </p>
          </div>
          <div className="relative z-10 mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-0 lg:shrink-0">
            <Button asChild size="lg" variant="brand" className="w-full sm:w-auto">
              <a
                href="https://x.com/Nearfunhub"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on X
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a
                href="https://www.tiktok.com/@nearfunhub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="h-4 w-4" />
                TikTok
              </a>
            </Button>
          </div>
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}
