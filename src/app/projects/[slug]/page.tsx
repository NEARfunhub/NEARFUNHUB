"use client";

import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Button } from "@/components/ui/button";

export default function ProjectDetailPage() {
  return (
    <PageContainer narrow>
      <ComingSoon
        description="Project profiles are coming soon."
        actionLabel="Back to Projects"
        actionHref="/projects"
      />
      <div className="mt-6 text-center">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
