"use client";

import {
  useState,
  useCallback,
  useMemo,
  useRef,
  type MouseEvent,
  type TouchEvent,
} from "react";
import type { ImageTag } from "@/types";
import { ProductTooltip } from "./ProductTooltip";

interface MarkerProps {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
  index?: number;
}

/**
 * Premium marker/hotspot with elegant glass morphism design
 * Features: Multi-layer glow, smooth animations, large touch targets
 */
export function Marker({ tag, onEdit, onDelete, index }: MarkerProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const hideTimeoutRef = useRef<number | null>(null);

  // Smart tooltip positioning based on marker location
  const tooltipPosition = useMemo(() => {
    if (tag.y < 25) return "bottom";
    if (tag.y > 75) return "top";
    if (tag.x < 20) return "right";
    if (tag.x > 80) return "left";
    return "top";
  }, [tag.x, tag.y]) as "top" | "bottom" | "left" | "right";

  // Clear any pending hide timeout
  const clearHideTimeout = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  // Show tooltip immediately, clear any pending hide
  const handleMouseEnter = useCallback(() => {
    clearHideTimeout();
    setShowTooltip(true);
  }, [clearHideTimeout]);

  // Hide tooltip with delay to allow clicking buttons
  const handleMouseLeave = useCallback(() => {
    clearHideTimeout();
    setIsPressed(false);
    hideTimeoutRef.current = window.setTimeout(() => {
      setShowTooltip(false);
    }, 200);
  }, [clearHideTimeout]);

  const handleClick = useCallback(
    (e: MouseEvent | TouchEvent) => {
      e.stopPropagation();
      clearHideTimeout();
      setShowTooltip((prev) => !prev);
    },
    [clearHideTimeout]
  );

  const handleEdit = useCallback(() => {
    clearHideTimeout();
    setShowTooltip(false);
    onEdit();
  }, [onEdit, clearHideTimeout]);

  const handleDelete = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      clearHideTimeout();
      setShowTooltip(false);
      onDelete();
    },
    [onDelete, clearHideTimeout]
  );

  const handleTouchStart = useCallback((e: TouchEvent) => {
    e.stopPropagation();
    setIsPressed(true);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsPressed(false);
  }, []);

  const handleMouseDown = useCallback(() => {
    setIsPressed(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  return (
    <div
      data-marker
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
      style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
    >
      {/* Product link marker - shopping tag style */}
      <div className="relative pointer-events-none">
        {/* Glow effect */}
        <div
          className="absolute -inset-1 rounded-full motion-safe:animate-glow-pulse opacity-50 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(74,197,224,0.6) 0%, transparent 70%)",
          }}
        />
        {/* Clickable marker */}
        <div className="relative transition-transform duration-200 group-hover:scale-110 pointer-events-auto">
          {/* Circular badge with shopping bag icon */}
          <div className="w-5 h-5 md:w-7 md:h-7 rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-teal-600 border border-white shadow-lg flex items-center justify-center">
            <svg
              className="w-3 h-3 md:w-4 md:h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {/* Shopping bag icon */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
          </div>
        </div>
        {/* Pulse ring */}
        <div className="absolute inset-0 w-5 h-5 md:w-7 md:h-7 rounded-full bg-teal-500/30 animate-ping pointer-events-none" />
      </div>

      {/* Rich Product Tooltip */}
      {showTooltip && (
        <ProductTooltip
          tag={tag}
          position={tooltipPosition}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
