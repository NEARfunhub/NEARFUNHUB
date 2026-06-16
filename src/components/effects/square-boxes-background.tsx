"use client";

import { cn } from "@/lib/utils";

interface SquareBoxesBackgroundProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  fade?: "none" | "bottom" | "radial";
}

export function SquareBoxesBackground({
  className,
  size = "md",
  fade = "none",
}: SquareBoxesBackgroundProps) {
  return (
    <div
      className={cn(
        "square-boxes-bg pointer-events-none absolute inset-0 z-[1]",
        size === "sm" && "square-boxes-bg--sm",
        size === "lg" && "square-boxes-bg--lg",
        fade === "bottom" && "square-boxes-bg--fade-bottom",
        fade === "radial" && "square-boxes-bg--fade-radial",
        className
      )}
      aria-hidden
    />
  );
}
