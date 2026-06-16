"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function CreatorsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Creators"
        description="NFT creators, designers, and meme makers shaping NEAR culture."
      />
      <ComingSoon
        description="Creator spotlights and talent showcases are coming soon. Watch UGC and edutainment on TikTok in the meantime."
        actionLabel="Follow on TikTok"
        actionHref="https://www.tiktok.com/@nearfunhub"
      />
    </PageContainer>
  );
}
