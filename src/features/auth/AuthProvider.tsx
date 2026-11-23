"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { tokenStore } from "@/lib/auth-storage";
import * as authApi from "@/features/auth/api/auth.api";
import type { LoginInput, RegisterInput, User } from "@/features/auth/types";

type Status = "loading" | "authenticated" | "anonymous";

interface AuthContextValue {
  user: User | null;
  status: Status;
  login: (input: LoginInput) => Promise<User>;
  register: (input: RegisterInput) => Promise<User>;
  logout: () => Promise<void>;
  /** Replace the cached user after a profile change (e.g. phone verified). */
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  // On first mount, restore the session from a stored token (if any).
  useEffect(() => {
    let active = true;

    if (!tokenStore.access && !tokenStore.refresh) {
      // Tokens live in localStorage, which only exists in the browser, so this
      // can't be the initial state (the static HTML is rendered without it).
      // Deferred so the state update isn't synchronous inside the effect.
      queueMicrotask(() => {
        if (active) setStatus("anonymous");
      });
      return () => {
        active = false;
      };
    }

    authApi
      .fetchMe()
      .then((u) => {
        if (!active) return;
        setUser(u);
        setStatus("authenticated");
      })
      .catch(() => {
        if (!active) return;
        tokenStore.clear();
        setUser(null);
        setStatus("anonymous");
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (input: LoginInput) => {
    const res = await authApi.login(input);
    tokenStore.set({ access: res.access, refresh: res.refresh });
    setUser(res.user);
    setStatus("authenticated");
    return res.user;
  }, []);

  const register = useCallback(
    async (input: RegisterInput) => {
      await authApi.register(input);
      // The backend's register returns the user but no tokens, so we immediately
      // log in with the same credentials to establish a session.
      return login({ phone_number: input.phone_number, password: input.password });
    },
    [login],
  );

  const logout = useCallback(async () => {
    const refresh = tokenStore.refresh;
    try {
      if (refresh) await authApi.logout(refresh);
    } catch {
      /* best-effort: clear locally even if the server call fails */
    }
    tokenStore.clear();
    setUser(null);
    setStatus("anonymous");
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, register, logout, updateUser: setUser }),
    [user, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}