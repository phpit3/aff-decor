# Mobile-First Responsive Design for Image Tagging - Research Report

**Date**: 2025-12-16 | **Focus**: React 18 + TypeScript + Vite + Tailwind CSS

---

## 1. RESPONSIVE TOOLBAR & NAVIGATION PATTERNS

### Tailwind Breakpoints Strategy
- **sm**: 640px | **md**: 768px (primary toggle) | **lg**: 1024px | **xl**: 1280px
- Mobile-first: Base styles apply everywhere; use `md:`, `lg:` prefixes to override
- Primary breakpoint: Use `md` (768px) to switch from hamburger to desktop toolbar

### Hamburger Menu Implementation
```tsx
// Mobile-first approach
<header className="flex items-center justify-between p-4 md:p-6">
  {/* Hamburger - visible on mobile only */}
  <button className="md:hidden flex items-center w-12 h-12">
    <svg className="w-6 h-6" />
  </button>

  {/* Logo */}
  <div className="flex-1">Logo</div>

  {/* Desktop nav - hidden on mobile */}
  <nav className="hidden md:flex gap-4">Items</nav>
</header>
```

### Drawer Navigation (Mobile)
- Slide in from left edge with `transform -translate-x-full` → `translate-x-0`
- Use `transition-transform duration-300` for smooth motion
- Implement swipe gesture to close (library-based, see section 3)
- Placement: Top-left corner is conventional
- Key principle: 44px minimum touch targets for all menu items

---

## 2. TOUCH-FRIENDLY INTERACTIONS

### Touch Target Sizing (44px Minimum)
```tsx
// Button component
<button className="min-w-[44px] min-h-[44px] flex items-center justify-center">
  Icon
</button>

// With spacing between targets
<div className="gap-3">
  <button className="w-12 h-12" />
  <button className="w-12 h-12" />
</div>
```

### CSS `touch-action` Property
| Value | Effect |
|-------|--------|
| `touch-action: auto` | Browser handles all gestures |
| `touch-action: none` | Disable browser panning/zoom (custom handling) |
| `touch-action: pan-x pan-y` | Horizontal & vertical panning only |
| `touch-action: manipulation` | Panning + pinch zoom; disables double-tap zoom |
| `touch-action: pinch-zoom` | Multi-finger zoom gestures |

**For image tagging**: Use `touch-action: none` on canvas element + `pinch-zoom` for image controls.

### Pinch-Zoom Implementation
```tsx
// Example with react-zoom-pan-pinch
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

<TransformWrapper
  initialScale={1}
  initialPositionX={0}
  initialPositionY={0}
>
  <TransformComponent>
    <img src="..." alt="tagging-image" className="touch-action-none" />
  </TransformComponent>
</TransformWrapper>
```

---

## 3. TOUCH GESTURE LIBRARIES & NPM PACKAGES

### Top 3 Recommended Libraries

**1. react-zoom-pan-pinch** (Most Popular)
- npm: `npm install react-zoom-pan-pinch`
- Features: Fast, lightweight, no external deps, supports touch/trackpad/mouse
- Best for: Image manipulation & tagging canvases
- Handles: Pinch zoom, pan, rotation

**2. @use-gesture/react** (Universal)
- npm: `npm install @use-gesture/react @react-three/fiber`
- Features: Handle drag, pinch, scroll, hover, wheel gestures
- Best for: Custom gesture handling + animation frameworks
- Imports: `useGesture`, `usePinch`, `useDrag` hooks

**3. react-quick-pinch-zoom**
- npm: `npm install react-quick-pinch-zoom`
- Features: Multi-touch zoom/drag on any DOM element
- Best for: Lightweight alternative, small bundle size

---

## 4. MOBILE-OPTIMIZED FORMS & INPUT HANDLING

### Bottom Sheet Modal Pattern
```tsx
// Using react-modal-sheet for web
import { Sheet } from 'react-modal-sheet';

<Sheet
  isOpen={open}
  onClose={() => setOpen(false)}
  detent="content-height"
  avoidKeyboard={true} // Auto-avoids soft keyboard
>
  <Sheet.Container>
    <Sheet.Content>
      <input className="w-full h-12" />
    </Sheet.Content>
  </Sheet.Container>
</Sheet>
```

### Soft Keyboard Handling
- **Bottom sheets**: Use `avoidKeyboard={true}` prop (built-in)
- **Modal positioning**: Use `env(keyboard-inset-height)` CSS variable (Virtual Keyboard API)
- **Tailwind approach**: Add bottom padding dynamically
  ```tsx
  const keyboardHeight = useVirtualKeyboardHeight(); // custom hook
  <div style={{ paddingBottom: `${keyboardHeight}px` }}>
    Form content
  </div>
  ```

### Recommended Library: `react-modal-sheet`
- npm: `npm install react-modal-sheet`
- Auto keyboard avoidance via Virtual Keyboard API + fallback to Visual Viewport API
- Accessibility built-in (focus trap, aria-hidden)

---

## 5. RESPONSIVE TOOLTIP/POPOVER POSITIONING

### Smart Positioning Libraries
**Best Option**: Headless UI (by Tailwind Labs)
- Works with Tailwind natively
- Auto-flips position if near viewport edge
- CSS variable control: `--anchor-gap`, `--anchor-offset`, `--anchor-padding`

**Alternative**: Shadcn/ui (Radix UI + Tailwind)
- Floating UI backend for collision detection
- Portal rendering for z-index isolation

### Implementation Pattern
```tsx
// Headless UI Popover
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'

<Popover>
  <PopoverButton className="w-12 h-12">Trigger</PopoverButton>
  <PopoverPanel
    anchor="bottom"
    className="max-w-xs p-2 rounded shadow-lg"
  >
    {/* Auto-positions; flips if near edge */}
  </PopoverPanel>
</Popover>
```

### Mobile Viewport Handling
- Use portal rendering to escape `overflow-hidden` parent containers
- Add `--anchor-padding: 8px` to ensure spacing from viewport edges
- For bottom popovers: Check available space, shift upward if needed
- Responsive width: `className="w-full sm:w-auto md:max-w-xs"`

---

## 6. TOUCH VS MOUSE INTERACTION PATTERNS

### Marker Placement Strategy
```tsx
// Unified touch + mouse handling
const handlePointerDown = (e: React.PointerEvent) => {
  const rect = canvasRef.current.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  placeMarker({ x, y, source: e.pointerType }); // 'touch' | 'mouse'
};

// Pointer events work for both touch & mouse
<canvas
  ref={canvasRef}
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  className="touch-action-none w-full max-w-full"
/>
```

### Differentiating Interactions
| Action | Touch | Mouse |
|--------|-------|-------|
| Single tap/click | Place marker | Place marker |
| Two-finger pinch | Zoom in/out | Scroll wheel |
| Two-finger pan | Move image | Click-drag |
| Long press | Context menu | Right-click |
| Double tap | Reset zoom | Double-click |

### Platform-Specific Considerations
- **iOS Safari**: Only supports `touch-action: auto` & `manipulation` (no `none`)
- **Android**: Full `touch-action` support, but test with common devices
- **Desktop**: Fallback to mouse events for all interactions

---

## 7. TAILWIND CSS RESPONSIVE UTILITIES REFERENCE

### Common Responsive Patterns
```tsx
// Hidden/shown based on breakpoint
<div className="hidden md:block">Desktop only</div>
<div className="md:hidden">Mobile only</div>

// Responsive sizing
<div className="w-full md:w-1/2 lg:w-1/3">Responsive width</div>

// Responsive gaps/padding
<div className="flex gap-2 md:gap-4 lg:gap-6">Items</div>

// Responsive flex direction
<div className="flex flex-col md:flex-row">Stack on mobile, row on desktop</div>

// Responsive text sizing
<h1 className="text-lg md:text-2xl lg:text-3xl">Responsive heading</h1>
```

### Max-width Breakpoint Variants (v4)
```tsx
// New in Tailwind v4: max-* variants for range targeting
<div className="block md:hidden">Visible: mobile to sm</div>
<div className="max-md:hidden">Visible: md and above</div>
```

---

## 8. IMPLEMENTATION CHECKLIST

- [ ] Use `md` breakpoint (768px) as primary desktop toggle
- [ ] Set minimum touch targets to 44×44px with `min-w-[44px] min-h-[44px]`
- [ ] Implement hamburger menu with smooth slide animation
- [ ] Add `touch-action: none` to interactive canvases
- [ ] Integrate `react-zoom-pan-pinch` for pinch/zoom/pan
- [ ] Use `react-modal-sheet` for bottom sheet forms
- [ ] Use Headless UI Popover for smart tooltip positioning
- [ ] Use Pointer Events API for unified touch/mouse handling
- [ ] Test on actual mobile devices (iOS Safari + Android Chrome)
- [ ] Add CSS variable customization for responsive breakpoints

---

## NPM PACKAGES SUMMARY

| Package | Command | Purpose |
|---------|---------|---------|
| react-zoom-pan-pinch | `npm i react-zoom-pan-pinch` | Pinch/zoom/pan for images |
| @use-gesture/react | `npm i @use-gesture/react` | Universal gesture handling |
| react-modal-sheet | `npm i react-modal-sheet` | Bottom sheets with keyboard avoidance |
| @headlessui/react | `npm i @headlessui/react` | Accessible popovers/tooltips |
| @floating-ui/react | `npm i @floating-ui/react` | Smart positioning (alternative) |

---

## Unresolved Questions

1. Will image tagging require rotation gestures (3-finger rotate)? → Affects library choice
2. Desktop/tablet split-view support needed? → Influences breakpoint strategy
3. Accessibility requirements (WCAG level)? → Affects keyboard navigation depth
4. iOS <= 12 support needed? → Limits touch-action API usage

## Sources

- [Mobile Navigation Design 2025 - WebStacks](https://www.webstacks.com/blog/mobile-navigation-menu-design)
- [Responsive Design Best Practices 2025](https://tonyweb.design/blog/responsive-design-best-practices-2025)
- [Material Design Navigation Patterns](https://m1.material.io/patterns/navigation.html)
- [MDN: touch-action CSS Property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action)
- [Tailwind CSS Responsive Design Docs](https://tailwindcss.com/docs/responsive-design)
- [react-zoom-pan-pinch NPM](https://www.npmjs.com/package/react-zoom-pan-pinch)
- [react-modal-sheet NPM](https://www.npmjs.com/package/react-modal-sheet)
- [Headless UI - Popover](https://headlessui.com/react/popover)
- [LogRocket: Zoom Pan Pinch in React](https://blog.logrocket.com/adding-zoom-pan-pinch-react-web-apps/)
- [DEV Community: Everything About Positioning Poppers](https://dev.to/atomiks/everything-i-know-about-positioning-poppers-tooltips-popovers-dropdowns-in-uis-3nkl)
