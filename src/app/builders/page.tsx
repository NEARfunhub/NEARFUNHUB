"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function BuildersPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Builders"
        description="Meet the top contributors building the NEAR ecosystem."
      />
      <ComingSoon
        description="Builder profiles and leaderboards are on the way. Follow us on X for creator spotlights in the meantime."
        actionLabel="Follow on X"
        actionHref="https://x.com/Nearfunhub"
      />
    </PageContainer>
  );
}
