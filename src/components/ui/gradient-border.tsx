"use client";

import { cn } from "@/lib/utils";

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  glow?: boolean;
}

export function GradientBorder({
  children,
  className,
  innerClassName,
  glow = false,
}: GradientBorderProps) {
  return (
    <div
      className={cn(
        "gradient-border rounded-2xl p-[1px]",
        glow && "gradient-border--glow",
        className
      )}
    >
      <div
        className={cn(
          "h-full w-full rounded-[calc(1rem-1px)] bg-card",
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
