# Phase 08: Compact Header on Scroll

## Context Links
- Parent plan: `./plan.md`
- Related: `./phase-02-responsive-toolbar.md`
- Component: `/src/components/Toolbar.tsx`
- Styles: `/src/index.css`

## Overview
- **Date**: 2025-12-16
- **Priority**: Medium
- **Status**: Completed
- **Review**: Passed

**Description**: Transform header into compact version when user scrolls down to maximize image viewing area.

## Key Insights
- Header already uses `sticky top-0` positioning
- Current height: ~72px (py-4 + logo h-12 + borders)
- Compact height target: ~48px
- Must maintain all functionality in both states
- Mobile drawer should work in both states

## Requirements

### Functional
- Detect scroll position (threshold: 50px)
- Shrink logo from h-12 to h-8
- Hide "Image Tagging" subtitle
- Reduce vertical padding (py-4 → py-2)
- Condense button sizes slightly
- Smooth CSS transition (300ms)

### Non-Functional
- Performance: Throttle scroll events (100ms)
- Accessibility: Preserve all interactive elements
- Mobile: Same behavior on all screen sizes

## Architecture

### State Management
```tsx
// In Toolbar.tsx
const [isCompact, setIsCompact] = useState(false);

useEffect(() => {
  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        setIsCompact(window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### CSS Classes
```css
/* Compact header transitions */
.header-compact {
  @apply py-2;
}
.header-full {
  @apply py-4;
}
.logo-compact {
  @apply h-8;
}
.logo-full {
  @apply h-12;
}
```

## Related Code Files

### Modify
| File | Action | Description |
|------|--------|-------------|
| `/src/components/Toolbar.tsx` | Modify | Add scroll detection, conditional classes |
| `/src/index.css` | Modify | Add transition utilities (optional) |

### No Changes
- Other components unaffected
- App.tsx unchanged

## Implementation Steps

### Step 1: Add Scroll State Hook
1. Import `useEffect` (already imported via useState)
2. Add `isCompact` state variable
3. Add scroll event listener with `requestAnimationFrame` throttling
4. Cleanup listener on unmount

### Step 2: Apply Conditional Classes
1. Header container: `py-4` → `${isCompact ? 'py-2' : 'py-4'}`
2. Logo: `h-12` → `${isCompact ? 'h-8' : 'h-12'}`
3. Subtitle: Add `${isCompact ? 'hidden' : 'hidden sm:inline'}`
4. Add `transition-all duration-300` to animated elements

### Step 3: Adjust Desktop Buttons (Optional)
1. Slightly reduce button padding in compact mode
2. Or keep buttons same size for consistency

### Step 4: Mobile Considerations
1. On mobile, header is already minimal
2. Only shrink logo, keep hamburger/badge same
3. Mobile drawer should still work

## Todo List
- [x] Add `isCompact` state and scroll listener
- [x] Apply conditional padding to header container
- [x] Apply conditional size to logo
- [x] Hide subtitle in compact mode
- [x] Add CSS transitions for smooth animation
- [x] Test on desktop and mobile
- [x] Verify all buttons remain functional
- [x] Verify mobile drawer works in both states

## Success Criteria
- Header shrinks after scrolling 50px
- Transition is smooth (no jank)
- All buttons/actions work in both states
- Mobile hamburger menu works
- Performance: No scroll lag (60fps)

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Scroll jank | Medium | Use `requestAnimationFrame` + passive listener |
| Layout shift | Low | Use fixed heights, not auto |
| Mobile issues | Low | Test on real devices |

## Security Considerations
- N/A - UI-only change, no data handling

## Next Steps
1. Implement the scroll detection
2. Test across browsers
3. Consider adding user preference to disable

## Code Snippet Preview

```tsx
// Toolbar.tsx - Key changes
export function Toolbar({ ... }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  // Scroll detection with RAF throttling
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsCompact(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-gradient border-b border-teal-100/30 sticky top-0 z-40 transition-all duration-300 ${isCompact ? 'py-2' : ''}`}>
      <div className={`max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between transition-all duration-300 ${isCompact ? 'py-1' : 'py-4'}`}>
        {/* Logo with transition */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.svg"
            alt="Goc Decor"
            className={`w-auto transition-all duration-300 ${isCompact ? 'h-8' : 'h-12'}`}
          />
          <span className={`text-sm text-slate-400 transition-opacity duration-300 ${isCompact ? 'hidden' : 'hidden sm:inline'}`}>
            Image Tagging
          </span>
        </div>
        {/* Rest of toolbar... */}
      </div>
    </header>
  );
}
```
