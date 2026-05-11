"use client";

import { onAuthStateChanged, signOut as firebaseSignOut, type User } from "firebase/auth";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getFirebaseAuth, initFirebaseAnalytics } from "@/lib/firebase/client";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { clearDemoSession, readDemoSession, type DemoSession } from "@/lib/demo-session";
import { fetchUserProfile, type UserProfile, type UserRole } from "@/lib/firebase/user-profile";

type AuthState = {
  firebaseEnabled: boolean;
  loading: boolean;
  user: User | null;
  profile: UserProfile | null;
  /** Demo-mode session when Firebase is off (browser only). */
  demoSession: DemoSession | null;
  /** Resolved role for routing and UI (Firestore profile beats demo session). */
  effectiveRole: UserRole | null;
  /** Signed in via Firebase or active demo session. */
  isSignedIn: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  refreshDemoSession: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const firebaseEnabled = isFirebaseConfigured();
  const [loading, setLoading] = useState(firebaseEnabled);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [demoSession, setDemoSession] = useState<DemoSession | null>(null);

  const syncDemo = useCallback(() => {
    setDemoSession(readDemoSession());
  }, []);

  const loadProfile = useCallback(async (u: User | null) => {
    if (!u) {
      setProfile(null);
      return;
    }
    try {
      const p = await fetchUserProfile(u.uid);
      setProfile(p);
    } catch {
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    if (!firebaseEnabled) return;
    void initFirebaseAnalytics().catch(() => {
      /* Analytics optional; never block app shell */
    });
  }, [firebaseEnabled]);

  useEffect(() => {
    syncDemo();
    const onStorage = () => syncDemo();
    const onAuth = () => syncDemo();
    window.addEventListener("storage", onStorage);
    window.addEventListener("novalearn-auth", onAuth as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("novalearn-auth", onAuth as EventListener);
    };
  }, [syncDemo]);

  useEffect(() => {
    if (!firebaseEnabled) {
      setLoading(false);
      return;
    }
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        clearDemoSession();
        syncDemo();
      }
      setUser(u);
      await loadProfile(u);
      setLoading(false);
    });
    return () => unsub();
  }, [firebaseEnabled, loadProfile, syncDemo]);

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (auth) await firebaseSignOut(auth);
    clearDemoSession();
    syncDemo();
    setUser(null);
    setProfile(null);
  }, [syncDemo]);

  const refreshProfile = useCallback(async () => {
    const auth = getFirebaseAuth();
    const u = auth?.currentUser ?? null;
    await loadProfile(u);
  }, [loadProfile]);

  const effectiveRole = useMemo((): UserRole | null => {
    if (profile?.role) return profile.role;
    if (!firebaseEnabled && demoSession?.role) return demoSession.role;
    return null;
  }, [profile, firebaseEnabled, demoSession]);

  const isSignedIn = useMemo(() => Boolean(user) || Boolean(!firebaseEnabled && demoSession), [user, firebaseEnabled, demoSession]);

  const value = useMemo(
    () => ({
      firebaseEnabled,
      loading,
      user,
      profile,
      demoSession,
      effectiveRole,
      isSignedIn,
      signOut,
      refreshProfile,
      refreshDemoSession: syncDemo,
    }),
    [firebaseEnabled, loading, user, profile, demoSession, effectiveRole, isSignedIn, signOut, refreshProfile, syncDemo],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
