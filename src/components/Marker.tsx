import {
  useState,
  useCallback,
  useMemo,
  useRef,
  type MouseEvent,
  type TouchEvent,
} from "react";
import type { ImageTag } from "../types";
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
      {/* Premium marker with layered effects */}
      <div className="relative">
        {/* Layer 1: Outer soft glow - creates depth */}
        <div className="marker-glow-outer" />

        {/* Layer 2: Animated pulse rings */}
        <div className="marker-pulse-ring marker-pulse-ring-1" />
        <div className="marker-pulse-ring marker-pulse-ring-2" />

        {/* Layer 3: Inner glow halo */}
        <div className="marker-glow-inner" />

        {/* Layer 4: Main marker button - large touch target (48x48) */}
        <button
          type="button"
          className={`marker-button ${isPressed ? 'marker-button-pressed' : ''} ${showTooltip ? 'marker-button-active' : ''}`}
          aria-label={`View product: ${tag.label}`}
          aria-expanded={showTooltip}
        >
          {/* Glass morphism background */}
          <div className="marker-glass" />

          {/* Gradient fill */}
          <div className="marker-gradient-fill" />

          {/* Icon container */}
          <div className="marker-icon-container">
            {/* Show index number if provided, otherwise show shopping icon */}
            {typeof index === 'number' ? (
              <span className="marker-index">{index + 1}</span>
            ) : (
              <svg
                className="marker-icon"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                {/* Plus icon for adding/viewing product */}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            )}
          </div>

          {/* Shine effect on hover */}
          <div className="marker-shine" />
        </button>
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
