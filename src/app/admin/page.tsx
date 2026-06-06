"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";

export default function AdminPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <PageContainer narrow className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Shield className="h-12 w-12" />
        <h1 className="mt-6 text-2xl font-bold">Admin access required</h1>
        <Button asChild className="mt-6">
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </PageContainer>
    );
  }

  return (
    <PageShell>
      <PageContainer>
        <PageHeader title="Admin Panel" description="Review and moderate submissions." />
        <ComingSoon description="Moderation tools are coming soon." actionLabel="Back to Dashboard" actionHref="/dashboard" />
      </PageContainer>
    </PageShell>
  );
}
