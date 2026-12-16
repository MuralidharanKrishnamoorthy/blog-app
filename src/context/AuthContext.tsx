"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";
import { setupInterceptors } from "../api/axios";
import { getCurrentUser, loginUser, logoutUser, refreshAccessToken } from "../services/auth.service";

type User = { id: string; name: string; email: string };

const AuthContext = createContext<{
  isLoading: boolean;
  user: User | null;
  accessToken: string | null;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
} | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setToken] = useState<string | null>(null);
  const auth = useRef({ token: null as string | null, version: 0 });
  const pendingRefresh = useRef<Promise<{ accessToken: string }> | null>(null);

  const setAccessToken = useCallback((token: string | null) => {
    auth.current.token = token;
    setToken(token);
    if (!token) setUser(null);
  }, []);

  const loadUser = useCallback(async () => {
    const version = auth.current.version;
    const data = await getCurrentUser();
    if (version === auth.current.version && auth.current.token) setUser(data.user);
  }, []);

  const refresh = useCallback(async () => {
    if (pendingRefresh.current) {
      await pendingRefresh.current;
      return;
    }

    const version = auth.current.version;
    const restoring = !auth.current.token;
    try {
      pendingRefresh.current = refreshAccessToken();
      const { accessToken } = await pendingRefresh.current;
      if (version === auth.current.version) setAccessToken(accessToken);
    } catch (error) {
      const expired = isAxiosError(error) && error.response?.status === 401;
      if (expired && version === auth.current.version) setAccessToken(null);
      throw error;
    } finally {
      pendingRefresh.current = null;
    }

    if (restoring && version === auth.current.version) await loadUser();
  }, [setAccessToken, loadUser]);

  useEffect(() => {
    const cleanup = setupInterceptors(auth.current, refresh, () => setAccessToken(null));
    if (!pendingRefresh.current) {
      refresh()
        .catch(() => {})
        .finally(() => setIsLoading(false));
    }
    return cleanup;
  }, [refresh, setAccessToken]);

  const login = async (credentials: { email: string; password: string }) => {
    const version = auth.current.version;
    await pendingRefresh.current?.catch(() => undefined);
    if (version !== auth.current.version) return;
    const data = await loginUser(credentials);
    if (version !== auth.current.version) return;
    auth.current.version++;
    setUser(null);
    setAccessToken(data.accessToken);
    await loadUser();
  };

  const logout = async () => {
    auth.current.version++;
    setAccessToken(null);
    await pendingRefresh.current?.catch(() => undefined);
    await logoutUser();
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, isLoading, login, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthProvider is missing.");
  return auth;
};
