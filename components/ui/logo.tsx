"use client";

/**
 * SpaceShare Logo Component
 * Uses logo image from public folder
 */

import Image from "next/image";

type LogoProps = {
  size?: "xs" | "sm" | "md" | "lg";
  showText?: boolean;
  dark?: boolean;
  className?: string;
};

const sizes = {
  xs: { icon: 22, text: "text-sm" },
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 36, text: "text-xl" },
  lg: { icon: 48, text: "text-2xl" },
};

export function Logo({
  size = "lg",
  showText = true,
  dark = false,
  className = "",
}: LogoProps) {
  const { icon, text } = sizes[size];

  return (
    <div className={`flex items-center gap-2`}>
      {/* Logo Icon */}
      <Image
        src="/logo_new.png"
        alt="SpaceSharn Logo"
        width={icon}
        height={icon}
        className="rounded-[5px] bg-white"
      />

      {/* Text */}
      {showText && (
        <span
          className={`${text} font-bold ${
            dark ? "text-white" : "text-brand-dark"
          } ${className}`}
        >
          Space
          <span className={dark ? "text-white" : "text-brand-primary"}>
            Sharn
          </span>
        </span>
      )}
    </div>
  );
}

/**
 * Logo icon only (no text)
 */
export function LogoIcon({ size = 32 }: { size?: number }) {
  return (
    <Image
      src="/logo.png"
      alt="SpaceShare Logo"
      width={size}
      height={size}
      className="rounded-lg"
    />
  );
}
