"use client";

/**
 * Mobile bottom navigation bar
 * Floating pill design with animated active states
 */

import { Bell } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/lib/nav-config";

export function MobileNavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-full shadow-xl shadow-black/10 border border-slate-100/50">
        {navItems.map(({ href, icon: Icon, isPrimary }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className="relative p-3 rounded-full transition-all duration-300 ease-out"
            >
              {/* Active indicator */}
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
                  className={`w-6 h-6 transition-colors duration-200 ${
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
        <div className="w-px h-7 bg-slate-200 mx-1" />

        {/* Notifications */}
        <Link
          href="#notifications"
          className="relative p-3 rounded-full transition-all duration-300 ease-out"
        >
          <motion.div
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Bell className="w-6 h-6 text-slate-400" strokeWidth={2} />
          </motion.div>
        </Link>
      </div>
    </nav>
  );
}
