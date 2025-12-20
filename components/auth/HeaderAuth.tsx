"use client";

/**
 * Header auth component
 * Shows Login/SignUp buttons when logged out
 * Shows user avatar with dropdown menu when logged in
 */

import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useState } from "react";

export function HeaderAuth() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // Loading state - skeleton
  if (loading) {
    return <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse" />;
  }

  // Logged out - show login/signup buttons
  if (!user) {
    return (
      <div className="flex items-center gap-3 md:gap-3 flex-col md:flex-row w-full md:w-auto">
        <Link
          href="/login"
          className="w-full md:w-auto text-center md:text-left px-4 py-2.5 md:py-0 text-brand-secondary hover:text-brand-primary font-medium transition-colors rounded-xl md:rounded-none hover:bg-brand-light/20 md:hover:bg-transparent"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="w-full md:w-auto text-center px-4 py-2.5 rounded-xl md:rounded-full gradient-primary text-white font-medium text-sm hover:shadow-teal transition-all"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  // Logged in - show avatar with dropdown menu
  return (
    <div className="relative">
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
        aria-label="User menu"
      >
        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
          <span className="text-white text-sm font-semibold">
            {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
          </span>
        </div>
      </button>

      {menuOpen && (
        <>
          {/* Backdrop to close menu */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          {/* Dropdown menu */}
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
