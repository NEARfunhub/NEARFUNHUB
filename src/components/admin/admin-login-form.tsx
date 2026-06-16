"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAdmin } from "@/lib/actions/admin-auth";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="near-card rounded-2xl p-8 sm:p-10">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-near-green/20 bg-near-green-muted text-near-green">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Admin access
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to add and manage ecosystem listings.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const password = new FormData(e.currentTarget).get("password") as string;
              startTransition(async () => {
                const result = await loginAdmin(password);
                if (result.ok) {
                  const from = searchParams.get("from") || "/admin";
                  router.push(from.startsWith("/admin") ? from : "/admin");
                  router.refresh();
                } else {
                  setError(result.error || "Login failed");
                }
              });
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" variant="brand" className="w-full" disabled={pending}>
              {pending ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
