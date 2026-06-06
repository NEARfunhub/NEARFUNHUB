"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";

export function NearCta() {
  return (
    <AnimatedSection className="border-t border-border py-16 sm:py-24 lg:py-32">
      <PageContainer>
        <div className="near-card rounded-2xl p-6 sm:p-10 md:p-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="min-w-0 max-w-xl">
            <p className="near-section-label">Join the hub</p>
            <h2 className="font-display mt-3 text-[clamp(1.5rem,5vw,2.25rem)] font-medium tracking-tight sm:text-4xl">
              Build the culture with us
            </h2>
            <p className="mt-4 text-muted-foreground">
              Follow on X and TikTok for edutainment, creator spotlights, challenges,
              and STREAK launch updates.
            </p>
          </div>
          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row lg:mt-0 lg:shrink-0">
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
                TikTok
              </a>
            </Button>
          </div>
        </div>
      </PageContainer>
    </AnimatedSection>
  );
}
