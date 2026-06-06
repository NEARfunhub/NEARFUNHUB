"use client";

import * as React from "react";

export interface AuthUser {
  id: string;
  username: string;
  walletAddress?: string;
  email?: string;
  avatarUrl?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  connectNEAR: () => Promise<void>;
  connectGoogle: () => Promise<void>;
  disconnect: () => void;
  bookmarks: string[];
  toggleBookmark: (projectId: string) => void;
  upvotedProjects: string[];
  toggleUpvote: (projectId: string) => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "nearhub_auth";
const BOOKMARKS_KEY = "nearhub_bookmarks";
const UPVOTES_KEY = "nearhub_upvotes";

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [bookmarks, setBookmarks] = React.useState<string[]>([]);
  const [upvotedProjects, setUpvotedProjects] = React.useState<string[]>([]);

  React.useEffect(() => {
    const saved = loadJSON<AuthUser | null>(STORAGE_KEY, null);
    setUser(saved);
    setBookmarks(loadJSON(BOOKMARKS_KEY, []));
    setUpvotedProjects(loadJSON(UPVOTES_KEY, []));
    setIsLoading(false);
  }, []);

  const persistUser = (u: AuthUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const connectNEAR = async () => {
    // Simulated NEAR wallet connection, replace with @near-wallet-selector in production
    const mockAddress = `user${Math.floor(Math.random() * 10000)}.near`;
    const newUser: AuthUser = {
      id: crypto.randomUUID(),
      username: mockAddress,
      walletAddress: mockAddress,
    };
    persistUser(newUser);
  };

  const connectGoogle = async () => {
    const newUser: AuthUser = {
      id: crypto.randomUUID(),
      username: "google_user",
      email: "user@gmail.com",
    };
    persistUser(newUser);
  };

  const disconnect = () => persistUser(null);

  const toggleBookmark = (projectId: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId];
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const toggleUpvote = (projectId: string) => {
    setUpvotedProjects((prev) => {
      const next = prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId];
      localStorage.setItem(UPVOTES_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        connectNEAR,
        connectGoogle,
        disconnect,
        bookmarks,
        toggleBookmark,
        upvotedProjects,
        toggleUpvote,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
