"use client";

import { GlassBallCanvas } from "@/components/glass-ball/GlassBallCanvas";
import { LightRays } from "@/components/effects/light-rays";
import { SquareBoxesBackground } from "@/components/effects/square-boxes-background";

export function SiteGlassBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "linear-gradient(165deg, #dff7ec 0%, #c8ebd9 40%, #b5e0cc 100%)",
      }}
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% -10%, rgba(0, 236, 151, 0.22), transparent 60%), radial-gradient(ellipse 70% 50% at 85% 35%, rgba(0, 236, 151, 0.12), transparent 55%), radial-gradient(ellipse 60% 45% at 10% 60%, rgba(0, 200, 120, 0.1), transparent 50%)",
        }}
      />
      <GlassBallCanvas />
      <SquareBoxesBackground />
      <LightRays className="opacity-25" color="#00ec97" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
