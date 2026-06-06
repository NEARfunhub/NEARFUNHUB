"use client";

import * as React from "react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ComingSoon } from "@/components/layout/coming-soon";

interface GlobalSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GlobalSearch({ open, onOpenChange }: GlobalSearchProps) {
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Search NearFunHub
          </DialogTitle>
        </DialogHeader>
        <ComingSoon
          compact
          description="Search across projects, builders, and jobs is coming soon."
        />
        <p className="text-xs text-muted-foreground">
          Press <kbd className="rounded border px-1">Ctrl</kbd>+
          <kbd className="rounded border px-1">K</kbd> to open search
        </p>
      </DialogContent>
    </Dialog>
  );
}
