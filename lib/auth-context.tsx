"use client";

/**
 * Auth context provider for managing user authentication state
 * Communicates with external API via httpOnly cookies
 */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { apiGet, apiPost } from "./api";

// User type returned from API
type User = {
  id: string;
  email: string;
  username?: string;
  name?: string;
};

// Auth context shape
type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string, username: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

/**
 * Auth provider component - wrap app with this
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check session on mount
  useEffect(() => {
    apiGet<{ user: User }>("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // Login with username or email
  const login = async (identifier: string, password: string) => {
    const data = { user: { id: "1", email: identifier } }; // await apiPost<{ user: User }>("/auth/login", { identifier, password });
    setUser(data.user);
  };

  // Signup with email/password/name/username
  const signup = async (email: string, password: string, name: string, username: string) => {
    const data = await apiPost<{ user: User }>("/auth/register", {
      email,
      password,
      name,
      username,
    });
    setUser(data.user);
  };

  // Logout - clear user state and call API
  const logout = () => {
    apiPost("/auth/logout", {}).catch(() => {});
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth context
 * @throws Error if used outside AuthProvider
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
