# Phase 4: Route Protection

**Goal**: Implement defense-in-depth with middleware + layout guards

## Protection Strategy

1. **Middleware** - First line of defense, redirects on protected routes
2. **Layout guards** - Server-side session check in layout components
3. **Page guards** - Individual page-level checks where needed

## Tasks

### 4.1 Middleware Configuration

Create `middleware.ts` at project root:

```typescript
import { NextRequest, NextResponse } from "next/server";

// Routes requiring authentication
const protectedRoutes = [
  "/hotspot",
  "/profile",
  "/settings",
  "/dashboard",
];

// Routes only for unauthenticated users
const authRoutes = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
];

// Public routes (no auth check)
const publicRoutes = [
  "/",
  "/feeds",
  "/api",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip API routes (handled by Better Auth)
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  // Check for session cookie
  const sessionCookie = request.cookies.get("better-auth.session_token");
  const isAuthenticated = !!sessionCookie?.value;

  // Protected routes: redirect to login if not authenticated
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Auth routes: redirect to feeds if already authenticated
  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/feeds", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
```

### 4.2 Protected Layout Component

Create `components/auth/ProtectedLayout.tsx`:

```tsx
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-server";

interface ProtectedLayoutProps {
  children: React.ReactNode;
  fallbackUrl?: string;
}

/**
 * Server-side layout guard for protected routes
 * Wraps content that requires authentication
 */
export async function ProtectedLayout({
  children,
  fallbackUrl = "/login",
}: ProtectedLayoutProps) {
  const session = await getSession();

  if (!session) {
    redirect(fallbackUrl);
  }

  return <>{children}</>;
}
```

### 4.3 Auth Context Provider (Optional)

Create `components/auth/AuthProvider.tsx`:

```tsx
"use client";

import { createContext, useContext, ReactNode } from "react";
import { useSession } from "@/lib/auth-client";

interface AuthContextType {
  user: {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
  } | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = useSession();

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        isLoading: isPending,
        isAuthenticated: !!session?.user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
```

### 4.4 Update Root Layout

Update `app/layout.tsx` to include AuthProvider:

```tsx
import type { Metadata } from "next";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpaceShare - Transform Your Space Into Gold",
  description: "Discover endless decor inspiration and monetize your style with affiliate links",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

### 4.5 User Menu Component

Create `components/auth/UserMenu.tsx`:

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, LogOut, Settings, ChevronDown } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";

export function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse" />
    );
  }

  if (!session) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => router.push("/login")}
          className="px-4 py-2 text-sm font-medium text-brand-primary hover:text-brand-secondary transition-colors"
        >
          Sign in
        </button>
        <button
          onClick={() => router.push("/signup")}
          className="px-4 py-2 text-sm font-medium text-white btn-primary rounded-lg"
        >
          Sign up
        </button>
      </div>
    );
  }

  const user = session.user;
  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email[0].toUpperCase();

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
      >
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || "User"}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-medium text-sm">
            {initials}
          </div>
        )}
        <ChevronDown
          className={`w-4 h-4 text-slate-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="font-medium text-brand-dark truncate">
              {user.name || "User"}
            </p>
            <p className="text-sm text-brand-secondary truncate">
              {user.email}
            </p>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button
              onClick={() => {
                setIsOpen(false);
                router.push("/profile");
              }}
              className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <User className="w-4 h-4" />
              Profile
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                router.push("/settings");
              }}
              className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>

          {/* Sign Out */}
          <div className="border-t border-slate-100 pt-1">
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

### 4.6 Integrate UserMenu into Navigation

Update navigation in `components/HomePage.tsx` or create a shared header:

```tsx
// Example: Add to existing navigation
import { UserMenu } from "@/components/auth/UserMenu";

// In nav section, replace or add:
<div className="hidden md:flex items-center gap-4">
  {/* ... existing nav links ... */}
  <UserMenu />
</div>
```

### 4.7 Protected Route Example

Example protected page with layout guard:

```tsx
// app/profile/page.tsx
import { ProtectedLayout } from "@/components/auth/ProtectedLayout";
import { getUser } from "@/lib/auth-server";

export default async function ProfilePage() {
  return (
    <ProtectedLayout>
      <ProfileContent />
    </ProtectedLayout>
  );
}

async function ProfileContent() {
  const user = await getUser();

  return (
    <div className="container mx-auto p-6">
      <h1>Profile</h1>
      <p>Welcome, {user?.name || user?.email}</p>
    </div>
  );
}
```

### 4.8 Add Auth Export

Update `components/auth/index.ts`:

```tsx
export { AuthInput } from "./AuthInput";
export { LoginForm } from "./LoginForm";
export { SignupForm } from "./SignupForm";
export { ForgotPasswordForm } from "./ForgotPasswordForm";
export { ResetPasswordForm } from "./ResetPasswordForm";
export { ProtectedLayout } from "./ProtectedLayout";
export { AuthProvider, useAuth } from "./AuthProvider";
export { UserMenu } from "./UserMenu";
```

## Route Protection Summary

| Route Pattern | Protection Level | Behavior |
|---------------|------------------|----------|
| `/` | Public | No auth required |
| `/feeds`, `/feeds/*` | Public | No auth required |
| `/login`, `/signup` | Auth-only | Redirect to /feeds if logged in |
| `/forgot-password` | Public | Always accessible |
| `/reset-password` | Public | Token validated in component |
| `/hotspot`, `/hotspot/*` | Protected | Redirect to /login if not auth |
| `/profile` | Protected | Redirect to /login if not auth |
| `/settings` | Protected | Redirect to /login if not auth |

## Validation Checklist

- [ ] Middleware redirects work correctly
- [ ] Protected routes require login
- [ ] Auth routes redirect logged-in users
- [ ] Session persists across page refreshes
- [ ] Sign out clears session
- [ ] UserMenu shows correct state
- [ ] No flash of wrong content

## Testing Scenarios

1. Visit `/hotspot` when logged out -> redirects to `/login`
2. Visit `/login` when logged in -> redirects to `/feeds`
3. Sign in -> redirected to `/feeds`
4. Sign out -> session cleared, redirected to `/`
5. Refresh page when logged in -> session persists
6. Open new tab when logged in -> session shared

---

**Implementation Complete**

Review all phases, run tests, verify auth flow end-to-end.
