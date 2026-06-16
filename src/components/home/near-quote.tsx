  "use client";

import { AnimatedSection } from "@/components/layout/animated-section";
import { PageContainer } from "@/components/layout/page-container";

export function NearQuote() {
  return (
    <AnimatedSection className="border-t border-border/50 section-py">
      <PageContainer className="max-w-[1400px]">
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="near-quote">
            &ldquo;Culture is not optional for ecosystem growth. it&rsquo;s how
            people decide to stay, create, and belong.&rdquo;
          </p>
          <footer className="near-quote-name mt-6 text-sm font-medium tracking-wide">
            NearFunHub
          </footer>
        </blockquote>
      </PageContainer>
    </AnimatedSection>
  );
}
