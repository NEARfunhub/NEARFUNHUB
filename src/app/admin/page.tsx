"use client";

import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  return (
    <PageShell>
      <PageContainer>
        <PageHeader title="Admin Panel" description="Review and moderate submissions." />
        <ComingSoon description="Moderation tools are coming soon." />
        <div className="mt-6 text-center">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </PageContainer>
    </PageShell>
  );
}
