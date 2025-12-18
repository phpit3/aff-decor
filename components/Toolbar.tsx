"use client";

import { Camera, Home, FocusIcon, Compass } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Simple header toolbar with logo and user avatar
 */
const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/hotspot", icon: FocusIcon, label: "Capture" },
  { href: "/feeds", icon: Compass, label: "Discover" },
];

export function Toolbar() {
  const [isCompact, setIsCompact] = useState(false);
  const pathname = usePathname();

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

  return (
    <div className="sticky top-0 z-40 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4 pb-2">
      <header
        className={`header-pill flex items-center justify-between w-full max-w-4xl transition-all duration-300 ${
          isCompact ? "px-3 sm:px-4 py-2" : "px-4 sm:px-6 py-3"
        }`}
      >
        {/* Logo & Quick Navigation Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 gradient-primary rounded-lg flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-base sm:text-lg font-bold gradient-text-primary hidden sm:inline">
                SpaceShare
              </span>
            </div>
          </Link>

          {/* Quick Navigation Menu */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map(({ href, icon: Icon, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl transition-all duration-200 ${
                    isActive
                      ? "gradient-primary text-white shadow-md"
                      : "text-brand-secondary hover:text-brand-primary hover:bg-brand-light/30"
                  }`}
                  title={label}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs sm:text-sm font-medium hidden sm:inline">
                    {label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Quick Navigation Menu */}
        {/* <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl transition-all duration-200 ${
                  isActive
                    ? "gradient-primary text-white shadow-md"
                    : "text-brand-secondary hover:text-brand-primary hover:bg-brand-light/30"
                }`}
                title={label}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium hidden sm:inline">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav> */}

        {/* Right side: user avatar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-sm font-bold">
            G
          </div>
        </div>
      </header>
    </div>
  );
}
