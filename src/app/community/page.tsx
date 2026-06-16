"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function CommunityPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Community"
        description="Active contributors, founders, and creators in the NEAR ecosystem."
      />
      <ComingSoon
        description="Community profiles and groups are coming soon. Join the conversation on X and TikTok today."
        actionLabel="Follow on X"
        actionHref="https://x.com/Nearfunhub"
      />
    </PageContainer>
  );
}
