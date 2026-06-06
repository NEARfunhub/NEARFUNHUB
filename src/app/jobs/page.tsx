"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function JobsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Jobs"
        description="Open roles across the NEAR ecosystem."
      />
      <ComingSoon
        description="Job listings are coming soon."
        actionLabel="Follow on X"
        actionHref="https://x.com/Nearfunhub"
      />
    </PageContainer>
  );
}
