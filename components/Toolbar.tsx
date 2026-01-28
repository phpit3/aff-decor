"use client";

/**
 * Header toolbar component
 * - Mobile: Minimal top header with logo and account icon
 * - Desktop: Floating pill header with inline navigation
 */

import { User } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./ui/logo";
import { navItems } from "@/lib/nav-config";

export function Toolbar() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      setIsLoading(false);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Scroll detection with RAF throttling for performance
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsCompact(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) {
    return <div className="h-16" />;
  }

  // Mobile Layout - Header only
  if (isMobile) {
    return (
      <header className="top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-100/80">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo size="sm" />
          </Link>

          {/* User Avatar - Link to Account */}
          <Link
            href="/account"
            className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-brand-primary/20 hover:scale-105 transition-transform"
          >
            <User className="w-5 h-5" />
          </Link>
        </div>
      </header>
    );
  }

  // Desktop Layout - Floating Pill Header
  return (
    <div className="sticky top-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4 pb-2">
      <header
        className={`header-pill flex items-center justify-between w-full max-w-4xl transition-all duration-300 ${
          isCompact ? "px-3 sm:px-4 py-2" : "px-4 sm:px-6 py-3"
        }`}
      >
        {/* Logo & Navigation */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center">
            <Logo size="sm" />
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="flex items-center gap-1">
            {navItems.map(({ href, icon: Icon, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "gradient-primary text-white shadow-md"
                      : "text-brand-secondary hover:text-brand-primary hover:bg-brand-light/30"
                  }`}
                  title={label}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Avatar - Link to Account */}
        <Link
          href="/account"
          className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform"
        >
          <User className="w-4 h-4" />
        </Link>
      </header>
    </div>
  );
}
