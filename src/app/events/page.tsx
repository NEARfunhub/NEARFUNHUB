"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function EventsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Events"
        description="Hackathons, meetups, workshops, and Twitter Spaces."
      />
      <ComingSoon
        description="Event listings and registrations are coming soon. Watch X and TikTok for live announcements."
        actionLabel="Follow on X"
        actionHref="https://x.com/Nearfunhub"
      />
    </PageContainer>
  );
}
