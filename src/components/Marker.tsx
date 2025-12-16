import {
  useState,
  useCallback,
  useMemo,
  type MouseEvent,
  type TouchEvent,
} from "react";
import type { ImageTag } from "../types";

interface MarkerProps {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * Vibrant marker/hotspot with smart tooltip positioning
 */
export function Marker({ tag, onEdit, onDelete }: MarkerProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  // Smart tooltip positioning based on marker location
  const tooltipPosition = useMemo(() => {
    if (tag.y < 20) return "bottom";
    if (tag.y > 80) return "top";
    if (tag.x < 15) return "right";
    if (tag.x > 85) return "left";
    return "top";
  }, [tag.x, tag.y]);

  const tooltipClasses = useMemo(() => {
    const base = "absolute z-30 motion-safe:animate-fade-in";
    switch (tooltipPosition) {
      case "bottom":
        return `${base} top-full left-1/2 -translate-x-1/2 mt-1`;
      case "left":
        return `${base} right-full top-0 mr-2`;
      case "right":
        return `${base} left-full top-0 ml-2`;
      default: // top
        return `${base} bottom-full left-1/2 -translate-x-1/2 mb-1`;
    }
  }, [tooltipPosition]);

  const arrowClasses = useMemo(() => {
    const base = "absolute w-2 h-2 bg-slate-800 rotate-45";
    switch (tooltipPosition) {
      case "bottom":
        return `${base} -top-1 left-1/2 -translate-x-1/2`;
      case "left":
        return `${base} -right-1 top-1/2 -translate-y-1/2`;
      case "right":
        return `${base} -left-1 top-1/2 -translate-y-1/2`;
      default:
        return `${base} -bottom-1 left-1/2 -translate-x-1/2`;
    }
  }, [tooltipPosition]);

  const handleClick = useCallback(
    (e: MouseEvent | TouchEvent) => {
      e.stopPropagation();
      onEdit();
    },
    [onEdit]
  );

  const handleDelete = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      onDelete();
    },
    [onDelete]
  );

  const handleTouchStart = useCallback((e: TouchEvent) => {
    e.stopPropagation();
    setShowTooltip(true);
  }, []);

  return (
    <div
      data-marker
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
      style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onTouchStart={handleTouchStart}
      onClick={handleClick}
    >
      {/* Product link marker - shopping tag style */}
      <div className="relative pointer-events-none">
        {/* Glow effect */}
        <div
          className="absolute -inset-1 rounded-full motion-safe:animate-glow-pulse opacity-50 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(74,197,224,0.6) 0%, transparent 70%)',
          }}
        />
        {/* Clickable marker */}
        <div className="relative transition-transform duration-200 group-hover:scale-110 pointer-events-auto">
          {/* Circular badge with shopping bag icon */}
          <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-teal-600 border-2 border-white shadow-lg flex items-center justify-center">
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-white"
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
        <div className="absolute inset-0 w-7 h-7 md:w-9 md:h-9 rounded-full bg-teal-500/30 animate-ping pointer-events-none" />
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className={tooltipClasses}>
          <div className="bg-slate-800 text-white text-sm px-3 py-2 rounded-lg shadow-xl whitespace-nowrap flex items-center gap-3 min-w-max">
            <span className="font-medium">{tag.label}</span>
            <button
              onClick={handleDelete}
              className="w-6 h-6 flex items-center justify-center rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
              aria-label="Delete tag"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          {/* Arrow */}
          <div className={arrowClasses} />
        </div>
      )}
    </div>
  );
}
