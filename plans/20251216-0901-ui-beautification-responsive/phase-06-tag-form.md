# Phase 6: Tag Form with Bottom Sheet

**File**: `/Users/phucvuong/Desktop/gocdecor/src/components/TagForm.tsx`
**Dependency**: `npm install react-modal-sheet`

## 6.1 Responsive Behavior

```
Mobile (< 768px):                Desktop (≥ 768px):
┌─────────────────────────────┐  ┌────────────────────┐
│                             │  │ Product Name       │
│         (rest of UI)        │  │ ┌────────────────┐ │
│                             │  │ │ Sofa...        │ │
├─────────────────────────────┤  │ └────────────────┘ │
│ ═══════════                 │ ← │ [Save] [Cancel]   │
│ Product Name                │  └────────────────────┘
│ ┌─────────────────────────┐ │      ↑ Positioned near marker
│ │ Enter product name...   │ │
│ └─────────────────────────┘ │
│ [Save]           [Cancel]   │
└─────────────────────────────┘
  ↑ Bottom sheet slides up
```

## 6.2 Implementation

```tsx
// TagForm.tsx

import { useState, useCallback, useEffect, useRef, type KeyboardEvent, type FormEvent } from "react";
import { Sheet } from "react-modal-sheet";

interface TagFormProps {
  initialValue?: string;
  position: { x: number; y: number };
  onSubmit: (label: string) => void;
  onCancel: () => void;
}

// Desktop inline form
function InlineForm({ initialValue = "", onSubmit, onCancel, position }: TagFormProps) {
  const [label, setLabel] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = useCallback((e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = label.trim();
    if (trimmed) onSubmit(trimmed);
  }, [label, onSubmit]);

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
    else if (e.key === "Escape") onCancel();
  }, [handleSubmit, onCancel]);

  // Position form near marker, clamped to viewport
  const formStyle = {
    left: `clamp(1rem, ${position.x}%, calc(100% - 16rem))`,
    top: `${Math.min(position.y + 5, 70)}%`,
  };

  return (
    <div
      className="absolute z-40 motion-safe:animate-scale-in"
      style={formStyle}
      onClick={(e) => e.stopPropagation()}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-xl border border-slate-200 p-4 w-60"
      >
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Product Name
        </label>
        <input
          ref={inputRef}
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter product name..."
          className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent
            transition-shadow"
        />
        <div className="flex gap-2 mt-3">
          <button
            type="submit"
            disabled={!label.trim()}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">
          Enter to save • Esc to cancel
        </p>
      </form>
    </div>
  );
}

// Mobile bottom sheet
function BottomSheetForm({ initialValue = "", onSubmit, onCancel }: Omit<TagFormProps, "position">) {
  const [label, setLabel] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Delay focus to let sheet animate
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = useCallback((e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = label.trim();
    if (trimmed) onSubmit(trimmed);
  }, [label, onSubmit]);

  return (
    <Sheet isOpen onClose={onCancel} detent="content-height">
      <Sheet.Container className="!bg-white !rounded-t-2xl">
        <Sheet.Header>
          <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-3" />
        </Sheet.Header>
        <Sheet.Content>
          <form onSubmit={handleSubmit} className="px-4 pb-safe">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              {initialValue ? "Edit Tag" : "Add Product Tag"}
            </h2>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Product Name
            </label>
            <input
              ref={inputRef}
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Enter product name..."
              className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent"
            />
            <div className="flex gap-3 mt-4 mb-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 btn-secondary py-3"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!label.trim()}
                className="flex-1 btn-primary py-3 disabled:opacity-50"
              >
                Save Tag
              </button>
            </div>
          </form>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={onCancel} />
    </Sheet>
  );
}

// Responsive wrapper
export function TagForm(props: TagFormProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return <BottomSheetForm {...props} />;
  }
  return <InlineForm {...props} />;
}
```

## 6.3 Key Changes

| Before | After |
|--------|-------|
| Single form for all sizes | Bottom sheet on mobile, inline on desktop |
| Basic white card | Rounded corners, colored focus rings |
| Fixed position logic | Clamped positioning prevents overflow |
| No keyboard hints | Visible keyboard shortcuts |
| Small input | Larger touch targets on mobile (py-3) |
| No safe area | `pb-safe` for iPhone home indicator |

## 6.4 Bottom Sheet Features

- Swipe down to dismiss
- Backdrop tap to close
- Auto-avoids keyboard
- Drag handle indicator
- Content-height detent (not full screen)

## 6.5 Verification

- [ ] Bottom sheet appears on mobile viewport
- [ ] Inline form appears on desktop
- [ ] Input auto-focuses on both
- [ ] Swipe-to-dismiss works
- [ ] Keyboard avoidance works on mobile
- [ ] Form submits on Enter key (desktop)
- [ ] Cancel closes form
- [ ] Safe area padding on iPhone
