import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  expiresAt: Date | null;
  isSubscribed: boolean;
  refreshSubscription: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionReady, setSessionReady] = useState(false);
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setSessionReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const userId = session?.user?.id ?? null;

  const loadSubscription = useCallback(async () => {
    if (!userId) {
      setExpiresAt(null);
      return;
    }
    const { data, error } = await supabase
      .from("subscriptions")
      .select("expires_at")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) {
      console.error("Could not load subscription", error.message);
      setExpiresAt(null);
      return;
    }
    setExpiresAt(data ? new Date(data.expires_at) : null);
  }, [userId]);

  useEffect(() => {
    let cancelled = false;
    loadSubscription().finally(() => {
      if (!cancelled) setLoadedFor(userId);
    });
    return () => {
      cancelled = true;
    };
  }, [loadSubscription, userId]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      loading: !sessionReady || (userId !== null && loadedFor !== userId),
      expiresAt,
      isSubscribed: !!expiresAt && expiresAt.getTime() > Date.now(),
      refreshSubscription: loadSubscription,
      signOut,
    }),
    [session, sessionReady, userId, loadedFor, expiresAt, loadSubscription, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
