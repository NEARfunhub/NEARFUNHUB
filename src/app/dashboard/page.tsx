"use client";

import Link from "next/link";
import { Wallet } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { PageShell } from "@/components/layout/page-shell";
import { ComingSoon } from "@/components/layout/coming-soon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/providers/auth-provider";

export default function DashboardPage() {
  const { user, connectNEAR, connectGoogle } = useAuth();

  if (!user) {
    return (
      <PageContainer narrow className="flex min-h-[55vh] flex-col items-center justify-center text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
          <Wallet className="h-7 w-7" />
        </div>
        <h1 className="mt-6 text-2xl font-bold">Connect your wallet</h1>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Sign in to access your dashboard when profiles and submissions launch.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button onClick={() => connectNEAR()}>
            <Wallet className="h-4 w-4" />
            Connect NEAR Wallet
          </Button>
          <Button variant="outline" onClick={() => connectGoogle()}>
            Sign in with Google
          </Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageShell>
      <PageContainer>
        <PageHeader title="Dashboard" description={`Welcome back, ${user.username}`} />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label className="text-muted-foreground">Username</Label>
                <p className="mt-1 font-medium">{user.username}</p>
              </div>
              {user.walletAddress && (
                <div>
                  <Label className="text-muted-foreground">Wallet</Label>
                  <p className="font-mono mt-1 text-sm">{user.walletAddress}</p>
                </div>
              )}
            </CardContent>
          </Card>
          <ComingSoon
            compact
            description="Project submissions, bookmarks, and submissions history are coming soon."
            actionLabel="Follow on X"
            actionHref="https://x.com/Nearfunhub"
          />
        </div>
      </PageContainer>
    </PageShell>
  );
}
