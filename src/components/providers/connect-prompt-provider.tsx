"use client";

import * as React from "react";
import { ConnectDialog } from "@/components/layout/connect-dialog";

interface ConnectPromptContextValue {
  openConnect: () => void;
}

const ConnectPromptContext =
  React.createContext<ConnectPromptContextValue | null>(null);

export function ConnectPromptProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <ConnectPromptContext.Provider value={{ openConnect: () => setOpen(true) }}>
      {children}
      <ConnectDialog open={open} onOpenChange={setOpen} />
    </ConnectPromptContext.Provider>
  );
}

export function useConnectPrompt() {
  const ctx = React.useContext(ConnectPromptContext);
  if (!ctx) {
    throw new Error("useConnectPrompt must be used within ConnectPromptProvider");
  }
  return ctx;
}
