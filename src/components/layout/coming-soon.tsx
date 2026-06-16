import Link from "next/link";
import { Sparkles } from "lucide-react";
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
  title = "Launching soon",
  description = "We're building this section. Follow us for updates.",
  actionLabel,
  actionHref,
  className,
  compact = false,
}: ComingSoonProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-border/60 bg-card/40 text-center backdrop-blur-sm",
        compact ? "px-6 py-12" : "px-8 py-16",
        className
      )}
    >
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-near-green/20 bg-near-green-muted text-near-green">
        <Sparkles className="h-5 w-5" />
      </div>
      <span className="status-pill mb-3">In development</span>
      <h3 className="font-display text-lg font-bold sm:text-xl">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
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
