# Phase 5: Vibrant Marker with Smart Tooltip

**File**: `/Users/phucvuong/Desktop/gocdecor/src/components/Marker.tsx`
**Dependency**: `@headlessui/react` (optional, for smart positioning)

## 5.1 Visual Design

```
Default marker:        Hover/Active:
    ╭─╮                   ╭───────────────────╮
   (●●●) ← pulse ring     │ Product Name  [×] │
    ╰─╯                   ╰───────┬───────────╯
                               ╭─╮│
                              (●●●)
                               ╰─╯

Colors:
- Coral dot (#FF6B6B) with pulse ring
- White border for visibility
- Colored shadow matching dot
```

## 5.2 Smart Positioning Logic

```tsx
// Determine tooltip position based on marker location
function getTooltipPosition(x: number, y: number) {
  // Near top edge → show below
  if (y < 20) return "bottom";
  // Near bottom edge → show above
  if (y > 80) return "top";
  // Near left edge → show right
  if (x < 15) return "right";
  // Near right edge → show left
  if (x > 85) return "left";
  // Default: above marker
  return "top";
}
```

## 5.3 Implementation

```tsx
// Marker.tsx

import { useState, useCallback, useMemo, type MouseEvent, type TouchEvent } from "react";
import type { ImageTag } from "../types";

interface MarkerProps {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
}

export function Marker({ tag, onEdit, onDelete }: MarkerProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  // Smart tooltip positioning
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
        return `${base} top-full left-1/2 -translate-x-1/2 mt-2`;
      case "left":
        return `${base} right-full top-1/2 -translate-y-1/2 mr-2`;
      case "right":
        return `${base} left-full top-1/2 -translate-y-1/2 ml-2`;
      default: // top
        return `${base} bottom-full left-1/2 -translate-x-1/2 mb-2`;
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

  const handleClick = useCallback((e: MouseEvent | TouchEvent) => {
    e.stopPropagation();
    onEdit();
  }, [onEdit]);

  const handleDelete = useCallback((e: MouseEvent) => {
    e.stopPropagation();
    onDelete();
  }, [onDelete]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    e.stopPropagation();
    setShowTooltip(true);
  }, []);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
      style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onTouchStart={handleTouchStart}
      onClick={handleClick}
    >
      {/* Marker dot */}
      <div className="relative">
        {/* Pulse ring */}
        <div className="absolute inset-0 w-6 h-6 -m-0.5 bg-coral-500 rounded-full animate-ping opacity-30" />
        {/* Solid dot */}
        <div className="relative w-5 h-5 bg-gradient-to-br from-coral-400 to-coral-600 rounded-full border-2 border-white shadow-coral transition-transform duration-200 group-hover:scale-125 motion-safe:animate-hotspot-pulse" />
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
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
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
```

## 5.4 Key Changes

| Before | After |
|--------|-------|
| Blue dot `bg-blue-500` | Coral gradient dot |
| Basic ping animation | Custom hotspot-pulse + ping |
| Fixed tooltip position (top) | Smart positioning based on edge proximity |
| `×` text delete button | Icon button with hover states |
| No touch handling | Touch shows tooltip |
| Plain shadow | Colored `shadow-coral` |

## 5.5 Edge Detection Thresholds

- **Top edge**: y < 20% → tooltip below
- **Bottom edge**: y > 80% → tooltip above
- **Left edge**: x < 15% → tooltip right
- **Right edge**: x > 85% → tooltip left
- **Default**: tooltip above

## 5.6 Verification

- [ ] Coral gradient dot renders
- [ ] Pulse animation plays smoothly
- [ ] Tooltip appears on hover (desktop)
- [ ] Tooltip appears on touch (mobile)
- [ ] Tooltip flips when marker near edges
- [ ] Delete button works with keyboard focus
- [ ] Arrow points to marker correctly
