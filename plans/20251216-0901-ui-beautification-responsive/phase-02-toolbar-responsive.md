# Phase 2: Responsive Toolbar

**File**: `/Users/phucvuong/Desktop/gocdecor/src/components/Toolbar.tsx`
**Breakpoint**: Mobile-first, `md:` for desktop

## 2.1 Component Structure

```
Mobile (< 768px):
┌─────────────────────────────────────┐
│ [☰]  Goc Decor           [Tag: 3]  │
└─────────────────────────────────────┘
        ↓ Hamburger opens drawer

Desktop (≥ 768px):
┌─────────────────────────────────────────────────────┐
│ Goc Decor  |  3 tags  |  [New] [Export] [Import]  │
└─────────────────────────────────────────────────────┘
```

## 2.2 Implementation

```tsx
// Toolbar.tsx - Key changes

import { useState, useCallback, type ChangeEvent } from "react";

interface ToolbarProps {
  onExport: () => void;
  onImport: (file: File) => void;
  onClear: () => void;
  onNewImage: () => void;
  hasData: boolean;
  tagCount: number;
}

export function Toolbar({ onExport, onImport, onClear, onNewImage, hasData, tagCount }: ToolbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleImportChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
      event.target.value = "";
      setIsMenuOpen(false);
    }
  }, [onImport]);

  const handleClearClick = useCallback(() => {
    if (window.confirm("Clear all data?")) {
      onClear();
      setIsMenuOpen(false);
    }
  }, [onClear]);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden btn-icon hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold bg-gradient-to-r from-coral-500 to-purple-500 bg-clip-text text-transparent">
            Goc Decor
          </h1>
          <span className="hidden sm:inline text-sm text-slate-400">Image Tagging</span>
        </div>

        {/* Tag count badge */}
        {tagCount > 0 && (
          <span className="md:hidden px-2 py-1 text-xs font-medium bg-coral-100 text-coral-600 rounded-full">
            {tagCount}
          </span>
        )}

        {/* Desktop actions */}
        <nav className="hidden md:flex items-center gap-3">
          {tagCount > 0 && (
            <span className="text-sm text-slate-500">{tagCount} tag{tagCount !== 1 ? "s" : ""}</span>
          )}
          <button onClick={onNewImage} className="btn-secondary">New Image</button>
          <button onClick={onExport} disabled={!hasData} className="btn-primary disabled:opacity-50">Export</button>
          <label className="btn-primary bg-gradient-to-r from-teal-400 to-teal-500 shadow-teal cursor-pointer">
            Import
            <input type="file" accept=".json" hidden onChange={handleImportChange} />
          </label>
          <button
            onClick={handleClearClick}
            disabled={!hasData}
            className="btn-icon text-red-500 hover:bg-red-50 disabled:opacity-50"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white motion-safe:animate-slide-down">
          <div className="px-4 py-3 space-y-2">
            <button onClick={() => { onNewImage(); setIsMenuOpen(false); }} className="w-full btn-secondary justify-center">
              New Image
            </button>
            <button onClick={() => { onExport(); setIsMenuOpen(false); }} disabled={!hasData} className="w-full btn-primary justify-center disabled:opacity-50">
              Export JSON
            </button>
            <label className="block w-full btn-primary bg-gradient-to-r from-teal-400 to-teal-500 shadow-teal text-center cursor-pointer">
              Import JSON
              <input type="file" accept=".json" hidden onChange={handleImportChange} />
            </label>
            <button onClick={handleClearClick} disabled={!hasData} className="w-full btn-secondary text-red-500 border-red-200 hover:bg-red-50 disabled:opacity-50">
              Clear All
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
```

## 2.3 Key Changes

| Before | After |
|--------|-------|
| Fixed desktop layout | Mobile hamburger + drawer |
| Basic bg-white | Glassmorphism bg-white/80 backdrop-blur |
| Blue/green/red buttons | Gradient vibrant buttons |
| No touch targets | 44px min touch targets |
| No animations | slide-down drawer animation |

## 2.4 Verification

- [ ] Hamburger visible on mobile, hidden on desktop
- [ ] Drawer animates open/close smoothly
- [ ] All buttons have 44px touch targets
- [ ] Gradient logo text renders correctly
- [ ] Tag count badge shows on mobile
- [ ] Actions work from both mobile drawer and desktop nav
