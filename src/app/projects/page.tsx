"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageContainer>
        <PageHeader
          title="Projects"
          description="Explore the NEAR ecosystem: DeFi, AI, gaming, NFTs, and more."
        />
        <ComingSoon
          description="The project directory is coming soon. Follow us on X for ecosystem updates and creator spotlights in the meantime."
          actionLabel="Follow on X"
          actionHref="https://x.com/Nearfunhub"
        />
      </PageContainer>
    </PageShell>
  );
}
