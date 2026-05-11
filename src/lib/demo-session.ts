import type { UserRole } from "@/lib/firebase/user-profile";

export const DEMO_SESSION_KEY = "novalearn_session";

export type DemoSession = {
  email?: string;
  role: UserRole;
  school?: string;
  yearGroup?: number;
  at?: string;
};

export function readDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as DemoSession;
    if (!data || typeof data.role !== "string") return null;
    return data;
  } catch {
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(DEMO_SESSION_KEY);
}

export function notifyDemoSessionChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("novalearn-auth"));
}
