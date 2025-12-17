"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface HoverCardContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openDelay: number;
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(
  null
);

interface HoverCardProps {
  children: React.ReactNode;
  openDelay?: number;
}

function HoverCard({ children, openDelay = 200 }: HoverCardProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <HoverCardContext.Provider value={{ isOpen, setIsOpen, openDelay }}>
      {children}
    </HoverCardContext.Provider>
  );
}

interface HoverCardTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
}

function HoverCardTrigger({ children, asChild }: HoverCardTriggerProps) {
  const context = React.useContext(HoverCardContext);
  if (!context)
    throw new Error("HoverCardTrigger must be used within HoverCard");

  const { setIsOpen, openDelay } = context;
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(true), openDelay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(false);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<React.HTMLAttributes<HTMLElement>>,
      {
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
      }
    );
  }

  return (
    <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {children}
    </div>
  );
}

interface HoverCardContentProps {
  children: React.ReactNode;
  className?: string;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom";
  sideOffset?: number;
}

function HoverCardContent({
  children,
  className,
  align = "center",
  side = "bottom",
  sideOffset = 4,
}: HoverCardContentProps) {
  const context = React.useContext(HoverCardContext);
  if (!context)
    throw new Error("HoverCardContent must be used within HoverCard");

  const { isOpen, setIsOpen } = context;

  if (!isOpen) return null;

  const alignClasses = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  };

  const sideClasses = {
    top: "bottom-full mb-" + sideOffset,
    bottom: "top-full mt-" + sideOffset,
  };

  return (
    <div
      className={cn(
        "absolute z-50 min-w-[8rem] rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
        "animate-in fade-in-0 zoom-in-95",
        alignClasses[align],
        side === "top"
          ? `bottom-full mb-${sideOffset}`
          : `top-full mt-${sideOffset}`,
        className
      )}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}
    </div>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
