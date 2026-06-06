"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { useConnectPrompt } from "@/components/providers/connect-prompt-provider";

export function useRequireAuth() {
  const { user } = useAuth();
  const { openConnect } = useConnectPrompt();

  const requireAuth = (action: () => void) => {
    if (!user) {
      openConnect();
      return;
    }
    action();
  };

  return { requireAuth, user };
}
