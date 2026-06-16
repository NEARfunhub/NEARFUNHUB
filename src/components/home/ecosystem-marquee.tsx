"use client";

const items = [
  "DeFi",
  "AI Agents",
  "Gaming",
  "NFTs",
  "Infrastructure",
  "Social",
  "Memecoins",
  "DAOs",
  "Wallets",
  "Oracles",
  "Bridges",
  "RWAs",
] as const;

function MarqueeUnit({ label }: { label: string }) {
  return (
    <span className="marquee-unit">
      <span className="text-sm font-medium tracking-[0.04em] text-foreground/55">
        {label}
      </span>
      <span className="marquee-dot" aria-hidden />
    </span>
  );
}

export function EcosystemMarquee() {
  const loop = [...items, ...items];

  return (
    <section className="marquee-glass relative overflow-hidden py-4 sm:py-5">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 marquee-fade-left sm:w-28"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 marquee-fade-right sm:w-28"
        aria-hidden
      />

      <div className="marquee-track animate-marquee">
        {loop.map((label, i) => (
          <MarqueeUnit key={`${label}-${i}`} label={label} />
        ))}
      </div>
    </section>
  );
}
