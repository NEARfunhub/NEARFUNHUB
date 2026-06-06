import { cn } from "@/lib/utils";

export function FilterBar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-6 flex w-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-soft)] sm:mb-8 sm:flex-row sm:flex-wrap sm:items-stretch sm:p-4 lg:flex-nowrap lg:items-center",
        className
      )}
    >
      {children}
    </div>
  );
}
