"use client";

import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Button } from "@/components/ui/button";

export default function CreatorDetailPage() {
  return (
    <PageContainer narrow>
      <ComingSoon
        description="Creator profiles are coming soon."
        actionLabel="Back to Creators"
        actionHref="/creators"
      />
      <div className="mt-6 text-center">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
