"use client";

import { Home, FocusIcon, Compass, Bell, User } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./ui/logo";
import { motion } from "framer-motion";

/**
 * Mobile app-like toolbar with:
 * - Mobile: Minimal top header + Floating pill bottom navigation
 * - Desktop: Floating pill header with inline navigation
 */
const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/hotspot", icon: FocusIcon, label: "Capture", isPrimary: true },
  { href: "/feeds", icon: Compass, label: "Discover" },
];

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

  // Mobile Layout
  if (isMobile) {
    return (
      <>
        {/* Mobile Top Header - Minimal */}
        <header className="top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-100/80">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo size="sm" />
            </Link>

            {/* User Avatar */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-brand-primary/20">
              G
            </div>
          </div>
        </header>

        {/* Mobile Bottom Floating Pill Navigation */}
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-1 px-3 py-2 bg-white rounded-full shadow-xl shadow-black/10 border border-slate-100/50">
            {navItems.map(({ href, icon: Icon, isPrimary }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className="relative p-2 rounded-full transition-all duration-300 ease-out"
                >
                  {/* Active indicator - soft yellow glow background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute inset-0 rounded-full ${
                        isPrimary
                          ? "bg-gradient-to-br from-amber-100 to-yellow-300"
                          : "bg-gradient-to-br from-teal-100 to-cyan-300"
                      }`}
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Icon */}
                  <motion.div
                    className="relative z-10"
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Icon
                      className={`w-5.5 h-5.5 transition-colors duration-200 ${
                        isActive
                          ? isPrimary
                            ? "text-amber-700"
                            : "text-brand-primary"
                          : "text-slate-400"
                      }`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </motion.div>
                </Link>
              );
            })}

            {/* Divider */}
            <div className="w-px h-6 bg-slate-200 mx-1" />

            {/* Additional icons (Bell & Profile like reference) */}
            <Link
              href="#notifications"
              className="relative p-2 rounded-full transition-all duration-300 ease-out"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Bell className="w-5.5 h-5.5 text-slate-400" strokeWidth={2} />
              </motion.div>
            </Link>

            <Link
              href="#profile"
              className="relative p-2 rounded-full transition-all duration-300 ease-out"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <User className="w-5.5 h-5.5 text-slate-400" strokeWidth={2} />
              </motion.div>
            </Link>
          </div>
        </nav>
      </>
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

        {/* User Avatar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-accent to-brand-primary flex items-center justify-center text-white text-sm font-bold shadow-md">
            G
          </div>
        </div>
      </header>
    </div>
  );
}
