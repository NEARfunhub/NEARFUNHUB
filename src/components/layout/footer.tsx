"use client";

import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const exploreLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/builders", label: "Builders" },
  { href: "/artists", label: "Artists" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
];

const socialLinks = [
  { href: "https://x.com/Nearfunhub", label: "X" },
  { href: "https://www.tiktok.com/@nearfunhub", label: "TikTok" },
  { href: "https://www.near.org/", label: "NEAR Protocol" },
];

const aboutLinks = [
  { href: "/dashboard", label: "Submit project" },
  { href: "https://x.com/Nearfunhub", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="glass-panel footer-near safe-px safe-pb mx-2 mb-2 mt-auto sm:mx-5 sm:mb-5">
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Where NEAR comes alive: edutainment, talent, and culture for the
              ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 md:col-span-8">
            <div>
              <h4 className="near-section-label">Explore</h4>
              <ul className="mt-4 space-y-2.5">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="near-section-label">Social</h4>
              <ul className="mt-4 space-y-2.5">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="near-section-label">About</h4>
              <ul className="mt-4 space-y-2.5">
                {aboutLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NearFunHub. All rights reserved.</p>
          <p>Built on NEAR Protocol</p>
        </div>
      </div>
    </footer>
  );
}
