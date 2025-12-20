# Implementation Guide

## 1. API Client

Create `lib/api.ts`:

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function apiPost<T>(endpoint: string, data: object): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // Important: sends/receives cookies
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return res.json();
}

export async function apiGet<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Request failed");
  return res.json();
}
```

## 2. Auth Context

Create `lib/auth-context.tsx`:

```typescript
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiGet, apiPost } from "./api";

type User = {
  id: string;
  email: string;
  name?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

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

  const login = async (email: string, password: string) => {
    const data = await apiPost<{ user: User }>("/auth/login", { email, password });
    setUser(data.user);
  };

  const signup = async (email: string, password: string, name: string) => {
    const data = await apiPost<{ user: User }>("/auth/register", { email, password, name });
    setUser(data.user);
  };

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

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
```

## 3. Login Form

Create `components/auth/LoginForm.tsx`:

```typescript
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
        />
      </div>
      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
        />
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl gradient-primary text-white font-semibold disabled:opacity-50 transition-all hover:shadow-teal active:scale-[0.98]"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
```

## 4. Signup Form

Create `components/auth/SignupForm.tsx`:

```typescript
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signup(email, password, name);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name"
        required
        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password (8+ characters)"
        required
        minLength={8}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl gradient-primary text-white font-semibold disabled:opacity-50 transition-all hover:shadow-teal active:scale-[0.98]"
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}
```

## 5. Auth Pages

Create `app/(auth)/layout.tsx`:

```typescript
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-light/20 to-white px-4">
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
```

Create `app/(auth)/login/page.tsx`:

```typescript
import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-2xl font-bold text-brand-dark mb-6 text-center">
        Welcome Back
      </h1>
      <LoginForm />
      <p className="text-center text-sm text-slate-500 mt-6">
        Don't have an account?{" "}
        <Link href="/signup" className="text-brand-primary font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
```

Create `app/(auth)/signup/page.tsx`:

```typescript
import { SignupForm } from "@/components/auth/SignupForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-2xl font-bold text-brand-dark mb-6 text-center">
        Create Account
      </h1>
      <SignupForm />
      <p className="text-center text-sm text-slate-500 mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
```

## 6. Header Auth Component

Create `components/auth/HeaderAuth.tsx`:

```typescript
"use client";

import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { User, LogOut } from "lucide-react";
import { useState } from "react";

export function HeaderAuth() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (loading) {
    return <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="text-brand-secondary hover:text-brand-primary font-medium transition-colors"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="px-4 py-2 rounded-full gradient-primary text-white font-medium text-sm hover:shadow-teal transition-all"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  // Logged in - show avatar menu
  return (
    <div className="relative">
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
          <span className="text-white text-sm font-semibold">
            {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
          </span>
        </div>
      </button>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
            <div className="px-4 py-2 border-b border-slate-100">
              <p className="font-medium text-brand-dark truncate">{user.name || "User"}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
```

## 7. Update HomePage Navigation

In `components/HomePage.tsx`, add HeaderAuth to the nav:

```typescript
// Add import at top
import { HeaderAuth } from "@/components/auth/HeaderAuth";

// In the Desktop Navigation section, add after the nav links:
{/* Desktop Navigation */}
<div className="hidden md:flex items-center gap-8">
  {/* ... existing nav links ... */}

  {/* Add this after the links */}
  <div className="ml-4 pl-4 border-l border-slate-200">
    <HeaderAuth />
  </div>
</div>

// For mobile menu button area, wrap with flex:
<div className="flex items-center gap-4">
  <div className="hidden md:block">
    <HeaderAuth />
  </div>
  {/* Mobile Menu Button */}
  <button ... />
</div>
```

## 8. Add AuthProvider to Layout

Update `app/layout.tsx`:

```typescript
import { AuthProvider } from "@/lib/auth-context";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

## API Requirements (Your Backend)

Your API must:
1. Accept `credentials: "include"` (CORS with credentials)
2. Set httpOnly cookie on login/register response
3. Provide these endpoints:

| Endpoint | Body | Response |
|----------|------|----------|
| POST `/auth/login` | `{email, password}` | `{user: {id, email, name}}` |
| POST `/auth/register` | `{email, password, name}` | `{user: {id, email, name}}` |
| GET `/auth/me` | - | `{user: {id, email, name}}` or 401 |
| POST `/auth/logout` | - | Clears cookie |

## CORS Config (Your Backend)

```javascript
// Example Express.js CORS
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
```
