/**
 * Shared navigation configuration
 * Used by Header and Footer components
 */

import { Home, FocusIcon, Compass, User, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  isPrimary?: boolean;
}

export const navItems: NavItem[] = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/hotspot", icon: FocusIcon, label: "Capture", isPrimary: true },
  { href: "/feeds", icon: Compass, label: "Discover" },
  { href: "/account", icon: User, label: "Account" },
];
