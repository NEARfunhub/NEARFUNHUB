"use client";

import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Button } from "@/components/ui/button";

export default function EventDetailPage() {
  return (
    <PageContainer narrow>
      <ComingSoon
        description="Event details are coming soon."
        actionLabel="Back to Events"
        actionHref="/events"
      />
      <div className="mt-6 text-center">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
