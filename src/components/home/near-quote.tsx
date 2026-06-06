"use client";

import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";

export function NearQuote() {
  return (
    <AnimatedSection className="border-t border-border py-16 sm:py-24 lg:py-32">
      <PageContainer className="max-w-[1400px]">
        <blockquote className="mx-auto max-w-4xl text-center">
          <p className="near-quote text-foreground">
            &ldquo;Culture is not optional for ecosystem growth; it is how
            people decide to stay, create, and belong.&rdquo;
          </p>
          <footer className="mt-8 text-sm text-muted-foreground">
            NearFunHub
          </footer>
        </blockquote>
      </PageContainer>
    </AnimatedSection>
  );
}
