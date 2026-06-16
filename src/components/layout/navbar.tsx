"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { GlobalSearch } from "@/components/layout/global-search";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/builders", label: "Builders" },
  { href: "/creators", label: "Creators" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="safe-px sticky top-0 z-50 w-full px-3 pt-2 sm:px-5 sm:pt-3">
        <div className="navbar-panel navbar-near mx-auto w-full min-w-0 max-w-[1400px] text-white">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:gap-6 sm:px-6 lg:px-8">
            <Logo className="[&_span]:text-white" />

            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm transition-all duration-200",
                      active
                        ? "bg-white/10 text-white"
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="hidden gap-2 text-white/60 hover:bg-white/5 hover:text-white sm:flex"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-4 w-4" />
                <kbd className="font-mono pointer-events-none hidden rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70 md:inline">
                  ⌘K
                </kbd>
              </Button>
              <Button
                asChild
                size="sm"
                className="hidden bg-white text-black hover:bg-white/90 sm:inline-flex"
              >
                <Link href="/projects">Explore</Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-white hover:bg-white/5 sm:hidden"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-white hover:bg-white/5 lg:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="safe-pb overflow-hidden border-t border-white/10 lg:hidden"
              >
                <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-sm transition-colors",
                          isActive(pathname, link.href)
                            ? "bg-white/10 text-white"
                            : "text-white/60 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href="/projects"
                      className="mt-2 block rounded-full bg-white px-4 py-2.5 text-center text-sm font-medium text-black"
                    >
                      Explore ecosystem
                    </Link>
                  </motion.div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
