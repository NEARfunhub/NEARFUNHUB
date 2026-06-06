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
];

export function EcosystemMarquee() {
  const doubled = [...items, ...items];

  return (
    <section className="relative overflow-hidden border-y border-border/50 bg-card/30 py-4 sm:py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-24" />
      <div className="flex animate-marquee gap-10 whitespace-nowrap">
        {doubled.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="font-display text-sm font-medium tracking-wide text-muted-foreground/80 sm:text-base"
          >
            {label}
            <span className="mx-10 text-brand-gradient opacity-60">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
}
