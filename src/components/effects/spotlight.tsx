"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function Spotlight({
  children,
  className,
  glowColor = "rgba(0, 0, 0, 0.06)",
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={cn("group relative overflow-hidden", className)}
      style={
        active
          ? ({
              background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 60%)`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
