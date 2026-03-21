import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authStorage } from '@shared/auth';
import { authService } from '@features/auth';
import { AuthUser } from '@entities/auth';
import { ApiError } from '@shared/api/types';

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextValue {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  signIn: (token: string, user: AuthUser) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  const signIn = useCallback(async (newToken: string, newUser: AuthUser) => {
    await authStorage.setToken(newToken);
    setToken(newToken);
    setUser(newUser);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    await authStorage.removeToken();
    setToken(null);
    setUser(null);
    setStatus('unauthenticated');
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) return;
    try {
      const me = await authService.me(token);
      setUser(me);
    } catch (err) {
      if (err instanceof ApiError && err.statusCode === 401) {
        await signOut();
      }
    }
  }, [token, signOut]);

  useEffect(() => {
    let mounted = true;

    const restore = async () => {
      const storedToken = await authStorage.getToken();
      if (!mounted) return;

      if (!storedToken) {
        setStatus('unauthenticated');
        return;
      }

      setToken(storedToken);
      setStatus('authenticated');

      try {
        const me = await authService.me(storedToken);
        if (!mounted) return;
        setUser(me);
      } catch (err) {
        if (!mounted) return;
        if (err instanceof ApiError && err.statusCode === 401) {
          await authStorage.removeToken();
          setToken(null);
          setStatus('unauthenticated');
        }
        setUser(null);
      }
    };

    restore();

    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      token,
      user,
      signIn,
      signOut,
      refreshUser,
    }),
    [status, token, user, signIn, signOut, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
