"use server";

import {
  clearAdminSession,
  isAdminAuthenticated,
  setAdminSession,
  verifyAdminPassword,
} from "@/lib/auth/admin";

export async function loginAdmin(password: string): Promise<{ ok: boolean; error?: string }> {
  if (!verifyAdminPassword(password)) {
    return { ok: false, error: "Invalid password" };
  }
  await setAdminSession();
  return { ok: true };
}

export async function logoutAdmin(): Promise<void> {
  await clearAdminSession();
}

export async function checkAdminAuth(): Promise<boolean> {
  return isAdminAuthenticated();
}
