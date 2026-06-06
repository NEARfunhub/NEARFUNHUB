import Link from "next/link";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ComingSoonProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
  compact?: boolean;
}

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function ComingSoon({
  title = "Coming soon",
  description = "We're building this section. Check back soon or follow us on social for updates.",
  actionLabel,
  actionHref,
  className,
  compact = false,
}: ComingSoonProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 text-center",
        compact ? "px-6 py-10" : "px-6 py-16",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-near-green">
        <Clock className="h-5 w-5" />
      </div>
      <h3 className="font-display text-lg font-medium sm:text-xl">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Button asChild variant="outline" className="mt-6">
          {isExternalHref(actionHref) ? (
            <a href={actionHref} target="_blank" rel="noopener noreferrer">
              {actionLabel}
            </a>
          ) : (
            <Link href={actionHref}>{actionLabel}</Link>
          )}
        </Button>
      )}
    </div>
  );
}
