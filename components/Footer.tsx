"use client";

/**
 * Simple footer with logo and copyright
 */

import { Logo } from "./ui/logo";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-brand-light/30 bg-white/50 backdrop-blur-sm py-3 sm:py-4 px-4 sm:px-6 pb-24 md:pb-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
        {/* Logo + Brand */}
        <Logo size="xs" />

        {/* Copyright */}
        <span className="text-[10px] sm:text-xs text-slate-400">
          © 2025 SpaceShare. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
