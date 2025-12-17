# Phase 5: Styling Configuration

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: Medium
**Status**: Pending
**Dependencies**: [Phase 4](./phase-04-component-adaptation.md)

---

## Overview

Configure Tailwind CSS for Next.js. Migrate globals.css, update tailwind.config.js content paths, ensure all custom animations and utilities work.

---

## Key Insights

- Tailwind config works nearly identical in Next.js
- Content paths must include `app/**/*` directory
- PostCSS config already updated in Phase 1
- Custom animations in tailwind.config.js migrate as-is

---

## Requirements

- Verify globals.css imports in layout.tsx
- Update tailwind.config.js content paths for new structure
- Ensure custom brand colors, animations work
- Test all custom CSS components (@layer components)

---

## Related Files

| File | Purpose |
|------|---------|
| app/globals.css | Global styles + Tailwind directives |
| tailwind.config.js | Theme extensions, custom animations |
| postcss.config.mjs | PostCSS plugins (created in Phase 1) |
| app/layout.tsx | Imports globals.css |

---

## Implementation Steps

### Step 1: Verify globals.css content

`app/globals.css` should contain same content as `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Teal palette from Goc Decor logo */
    --color-teal-primary: 23 127 154;
    --color-teal-secondary: 25 105 125;
    --color-teal-dark: 8 42 50;
    --color-teal-light: 176 234 249;
    --color-teal-accent: 74 197 224;
    --safe-area-bottom: env(safe-area-inset-bottom, 0px);
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
}

@layer components {
  /* All existing component styles... */
  .gradient-primary { ... }
  .btn-primary { ... }
  /* etc */
}

@layer utilities {
  /* All existing utility styles... */
  .touch-action-none { ... }
  .tooltip { ... }
  /* etc */
}
```

### Step 2: Update tailwind.config.js

Convert to TypeScript config (optional but recommended):

**Option A: Keep as .js (simpler)**:
```javascript
// /Users/phucvuong/Desktop/gocdecor/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts}',
    './lib/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        // Keep all existing color definitions
        teal: {
          50: "#F8FDFE",
          // ... all other shades
        },
        brand: {
          primary: "#177F9A",
          secondary: "#19697D",
          dark: "#082A32",
          light: "#B0EAF9",
          accent: "#4AC5E0",
        },
      },
      animation: {
        // Keep all existing animations
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        // ... all others
      },
      keyframes: {
        // Keep all existing keyframes
        fadeIn: { /* ... */ },
        slideUp: { /* ... */ },
        // ... all others
      },
      boxShadow: {
        teal: "0 4px 14px 0 rgba(23,127,154,0.35)",
        "teal-lg": "0 10px 25px -3px rgba(23,127,154,0.3)",
        "teal-glow": "0 0 20px rgba(23,127,154,0.4)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

**Key Changes**:
- Remove `"./index.html"` from content (no longer exists)
- Remove `"./src/**/*"` from content
- Add `"./app/**/*"` to content
- Add individual directories at root level

**Option B: Convert to TypeScript (.ts)**:
```typescript
// /Users/phucvuong/Desktop/gocdecor/tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts}',
    './lib/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      // ... same as above
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

### Step 3: Verify layout.tsx import

```tsx
// /Users/phucvuong/Desktop/gocdecor/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';  // CRITICAL: This line imports Tailwind

export const metadata: Metadata = {
  title: 'SpaceShare - Transform Your Space Into Gold',
  description: 'Discover endless decor inspiration and monetize your style',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
```

Note: Added `antialiased` class to body for better font rendering.

### Step 4: Verify PostCSS config

Already created in Phase 1:

```javascript
// /Users/phucvuong/Desktop/gocdecor/postcss.config.mjs
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

### Step 5: Test custom CSS classes

Verify these custom classes render correctly:

| Class | Location Used |
|-------|---------------|
| .gradient-primary | Toolbar, HomePage buttons |
| .gradient-text-primary | HomePage headings |
| .btn-primary | Toolbar buttons |
| .header-pill | Toolbar header |
| .marker-gradient | Marker component |
| .product-tooltip-compact | ProductTooltip |
| .icon-btn | Toolbar icon buttons |
| .tooltip | Toolbar icon tooltips |

---

## Content Path Comparison

| Old Path | New Path |
|----------|----------|
| `./index.html` | (removed) |
| `./src/**/*.{js,ts,jsx,tsx}` | (removed) |
| - | `./app/**/*.{js,ts,jsx,tsx,mdx}` |
| - | `./components/**/*.{js,ts,jsx,tsx}` |
| - | `./hooks/**/*.{js,ts}` |
| - | `./lib/**/*.{js,ts}` |

---

## Todo List

- [ ] Copy src/index.css content to app/globals.css (if not done in Phase 2)
- [ ] Update tailwind.config.js content array
- [ ] Verify globals.css import in app/layout.tsx
- [ ] Add `antialiased` class to body in layout.tsx
- [ ] Run `npm run dev` and verify styles load
- [ ] Test gradient-primary class renders correctly
- [ ] Test btn-primary hover/active states
- [ ] Test animations (fade-in, slide-up, etc.)
- [ ] Test marker-gradient pulse animation
- [ ] Test responsive breakpoints (md:, lg:)

---

## Success Criteria

- [ ] No Tailwind purge errors (all classes preserved)
- [ ] Brand colors render correctly (#177F9A etc)
- [ ] Custom animations play correctly
- [ ] Hover states work (btn-primary, icon-btn)
- [ ] Responsive design works at all breakpoints
- [ ] Custom shadows render (shadow-teal, shadow-teal-lg)
- [ ] Glassmorphism effects work (backdrop-blur)

---

## Risk Assessment

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Missing content path | Medium | Comprehensive content array |
| CSS purge removes classes | Low | All paths included |
| Animation timing different | Very Low | Same config values |

---

## Notes

- tailwindcss-animate plugin works same in Next.js
- If any styles missing, check content paths first
- Use browser DevTools to verify CSS is loaded
- Tailwind v3.4 is fully compatible with Next.js 14
