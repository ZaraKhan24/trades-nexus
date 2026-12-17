import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import authService from "../services/authService";
import { getAuthToken, getStoredUser, clearAuthSession } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getAuthToken());
  const [loading, setLoading] = useState(() => Boolean(getAuthToken()));
  const [error, setError] = useState("");

  const refreshUser = useCallback(async () => {
    const existingToken = getAuthToken();
    if (!existingToken) {
      setUser(null);
      setToken("");
      setLoading(false);
      return null;
    }

    setLoading(true);
    try {
      const me = await authService.getMe();
      setUser(me || getStoredUser());
      setToken(existingToken);
      setError("");
      return me;
    } catch (err) {
      // Keep cached user if offline/network error; clear only if unauthorized
      if (err?.status === 401) {
        clearAuthSession();
        setUser(null);
        setToken("");
      }
      setError(err?.message || "");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (getAuthToken()) {
      refreshUser();
    } else {
      setLoading(false);
    }
  }, [refreshUser]);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    setError("");
    try {
      const result = await authService.login(credentials);
      setUser(result?.user || null);
      setToken(result?.token || getAuthToken());
      return result;
    } catch (err) {
      const msg = err?.message || "Unable to sign in.";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    setError("");
    try {
      const result = await authService.register(payload);
      setUser(result?.user || null);
      setToken(result?.token || getAuthToken());
      return result;
    } catch (err) {
      const msg = err?.message || "Unable to create account.";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    setError("");
    const updated = await authService.updateProfile(profileData);
    setUser((prev) => ({ ...(prev || {}), ...(updated || profileData) }));
    return updated;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setToken("");
    setError("");
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      role: user?.role || null,
      isAuthenticated: Boolean(token || user),
      loading,
      error,
      setError,
      login,
      register,
      logout,
      refreshUser,
      updateProfile,
    }),
    [user, token, loading, error, login, register, logout, refreshUser, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }
  return ctx;
}

export default AuthContext;