"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/page-container";
import { useEcosystem } from "@/components/providers/ecosystem-provider";

export function PageShell({
  children,
  narrow,
}: {
  children: React.ReactNode;
  narrow?: boolean;
}) {
  const { isReady } = useEcosystem();

  if (!isReady) {
    return (
      <PageContainer narrow={narrow}>
        <Skeleton className="h-9 w-48 rounded-lg" />
        <Skeleton className="mt-3 h-4 w-72 max-w-full rounded-lg" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  return <>{children}</>;
}
