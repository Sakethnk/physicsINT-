import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { supabase } from './supabase';

const GUEST_KEY = 'physicsint.guest';

export type Player = { kind: 'account'; id: string; email: string | null } | { kind: 'guest' };

type AuthState = {
  loading: boolean;
  player: Player | null;
  /** False when no Supabase project is configured; only guest play is possible. */
  accountsEnabled: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<string | null>;
  playAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState<Player | null>(null);
  const [guest, setGuest] = useState(false);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const isGuest = (await AsyncStorage.getItem(GUEST_KEY)) === '1';
      if (supabase) {
        const { data } = await supabase.auth.getSession();
        const user = data.session?.user;
        if (active && user) setAccount({ kind: 'account', id: user.id, email: user.email ?? null });
      }
      if (active) {
        setGuest(isGuest);
        setLoading(false);
      }
    };
    init();

    const sub = supabase?.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      setAccount(user ? { kind: 'account', id: user.id, email: user.email ?? null } : null);
    });
    return () => {
      active = false;
      sub?.data.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return 'Accounts are not set up yet. Play as a guest for now.';
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error?.message ?? null;
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    if (!supabase) return 'Accounts are not set up yet. Play as a guest for now.';
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return error.message;
    if (!data.session) return 'Check your email to confirm your account, then sign in.';
    return null;
  }, []);

  const playAsGuest = useCallback(async () => {
    await AsyncStorage.setItem(GUEST_KEY, '1');
    setGuest(true);
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(GUEST_KEY);
    setGuest(false);
    if (supabase) await supabase.auth.signOut();
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      loading,
      player: account ?? (guest ? { kind: 'guest' } : null),
      accountsEnabled: supabase !== null,
      signIn,
      signUp,
      playAsGuest,
      signOut,
    }),
    [loading, account, guest, signIn, signUp, playAsGuest, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
