/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);
const TOKEN_KEY = 'cems.accessToken';
const unwrap = (response) => response?.data?.data ?? response?.data;

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  const refreshUser = useCallback(async () => {
    const result = unwrap(await authService.me());
    setUser(result?.user ?? result);
  }, []);

  const login = useCallback(async (credentials) => {
    const result = unwrap(await authService.login(credentials));
    // PROVISIONAL response adapter: confirm actual Spring Boot token/user envelope.
    const accessToken = result?.accessToken ?? result?.token;
    const authenticatedUser = result?.user;
    if (!accessToken || !authenticatedUser) {
      throw new Error('The login response did not include the expected token and user. Confirm the backend response contract.');
    }
    localStorage.setItem(TOKEN_KEY, accessToken);
    setToken(accessToken);
    setUser(authenticatedUser);
    return authenticatedUser;
  }, []);

  useEffect(() => {
    let mounted = true;
    if (token) authService.me().then((response) => { if (mounted) setUser(unwrap(response)?.user ?? unwrap(response)); }).catch(() => { if (mounted) logout(); }).finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [token, logout]);

  useEffect(() => {
    const onExpired = () => logout();
    window.addEventListener('cems:session-expired', onExpired);
    return () => window.removeEventListener('cems:session-expired', onExpired);
  }, [logout]);

  const value = useMemo(() => ({ user, token, role: user?.role ?? user?.userRole, isAuthenticated: Boolean(token && user), loading, login, logout, refreshUser }), [user, token, loading, login, logout, refreshUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
