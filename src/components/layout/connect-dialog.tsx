"use client";

import { Wallet } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";

interface ConnectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConnectDialog({ open, onOpenChange }: ConnectDialogProps) {
  const { connectNEAR, connectGoogle } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
              <Wallet className="h-5 w-5" />
            </span>
            Connect to continue
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Sign in to access your dashboard when profiles and submissions launch.
        </p>
        <div className="flex flex-col gap-2 pt-1">
          <Button onClick={() => { connectNEAR(); onOpenChange(false); }}>
            <Wallet className="h-4 w-4" />
            Connect NEAR Wallet
          </Button>
          <Button
            variant="outline"
            onClick={() => { connectGoogle(); onOpenChange(false); }}
          >
            Sign in with Google
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
