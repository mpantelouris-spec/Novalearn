import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import type { User } from "firebase/auth";
import { getFirebaseFirestore } from "./client";

export type UserRole = "student" | "teacher" | "parent" | "admin";

export type UserProfile = {
  email: string;
  displayName: string;
  role: UserRole;
  school?: string;
  yearGroup?: number | null;
  updatedAt?: unknown;
  createdAt?: unknown;
};

const USERS = "users";

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirebaseFirestore();
  if (!db) return null;
  const snap = await getDoc(doc(db, USERS, uid));
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
}

/** Initial profile write after sign-up. Uses merge so retries are safe; avoids a prior getDoc (fails offline). */
export async function writeUserProfile(
  user: User,
  data: Omit<UserProfile, "email" | "updatedAt" | "createdAt"> & { email?: string },
): Promise<void> {
  const db = getFirebaseFirestore();
  if (!db) throw new Error("Firestore is not initialised");
  await user.getIdToken();
  const ref = doc(db, USERS, user.uid);
  const role: UserRole = data.role === "admin" ? "student" : data.role;
  const base: Record<string, unknown> = {
    email: user.email ?? data.email ?? "",
    displayName: data.displayName || user.displayName || "",
    role,
    school: data.school ?? "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (data.yearGroup != null) base.yearGroup = data.yearGroup;
  await setDoc(ref, base);
}

export function dashboardPathForRole(role: UserRole): string {
  switch (role) {
    case "teacher":
      return "/dashboard/teacher";
    case "parent":
      return "/dashboard/parent";
    case "admin":
      return "/dashboard/admin";
    default:
      return "/dashboard/student";
  }
}

/** Student hub URL with optional year filter (must match dashboard `?year=` parsing). */
export function studentDashboardHref(yearGroup?: number | null): string {
  const base = "/dashboard/student";
  if (yearGroup == null || !Number.isFinite(yearGroup)) return base;
  const y = Math.trunc(Number(yearGroup));
  if (y < 1 || y > 6) return base;
  return `${base}?year=${y}`;
}
