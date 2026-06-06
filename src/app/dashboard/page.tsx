"use client";

import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function DashboardPage() {
  return (
    <PageShell>
      <PageContainer>
        <PageHeader title="Dashboard" description="Your NearFunHub profile and activity." />
        <ComingSoon
          description="Profiles, submissions, and bookmarks are on the way. Follow us on X for updates."
          actionLabel="Follow on X"
          actionHref="https://x.com/Nearfunhub"
        />
      </PageContainer>
    </PageShell>
  );
}
