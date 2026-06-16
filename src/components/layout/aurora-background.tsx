"use client";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden>
      <div className="absolute inset-0 near-grid-subtle opacity-40" />
      <div
        className="near-glow-orb absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0, 0, 0, 0.06) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}
