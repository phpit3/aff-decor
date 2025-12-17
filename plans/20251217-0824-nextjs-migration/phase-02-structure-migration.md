# Phase 2: Structure Migration

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: High
**Status**: Pending
**Dependencies**: [Phase 1](./phase-01-project-setup.md)

---

## Overview

Create Next.js App Router directory structure. Move files from `src/` to root-level directories. Create app/ folder with route structure.

---

## Key Insights

- Next.js App Router uses `/app` for routes (not `/pages`)
- Components stay in `/components` at root (not `src/components`)
- Hooks, utils, types move to root level
- `src/` folder can be deleted after migration

---

## Requirements

- Create `/app` directory with layout and page files
- Move `/src/components` -> `/components`
- Move `/src/hooks` -> `/hooks`
- Move `/src/utils` -> `/lib` (Next.js convention)
- Move `/src/types` -> `/types`
- Rename `src/index.css` -> `/app/globals.css`

---

## Current Structure

```
src/
├── App.tsx              # DELETE (replaced by app/layout.tsx)
├── main.tsx             # DELETE (Next.js handles entry)
├── index.css            # MOVE -> app/globals.css
├── pages/
│   ├── index.ts         # DELETE (barrel export not needed)
│   ├── HomePage.tsx     # Content moves to components
│   └── HotspotEditorPage.tsx
├── components/          # MOVE to /components
├── hooks/               # MOVE to /hooks
├── utils/               # MOVE to /lib
└── types/               # MOVE to /types
```

---

## Target Structure

```
gocdecor/
├── app/
│   ├── layout.tsx       # NEW: Root layout
│   ├── page.tsx         # NEW: Home route (/)
│   ├── globals.css      # MOVED from src/index.css
│   └── hotspot/
│       └── page.tsx     # NEW: Hotspot route (/hotspot)
├── components/
│   ├── HomePage.tsx     # MOVED (was src/pages/HomePage.tsx)
│   ├── HotspotEditorPage.tsx
│   ├── ImageUploader.tsx
│   ├── TaggableImage.tsx
│   ├── TagForm.tsx
│   ├── ProductTooltip.tsx
│   ├── Marker.tsx
│   └── Toolbar.tsx
├── hooks/
│   ├── useImageTags.ts
│   └── useInView.ts
├── lib/
│   ├── storage.ts
│   └── export.ts
├── types/
│   └── index.ts
└── public/              # Keep as-is
```

---

## Implementation Steps

### Step 1: Create app/ directory

```bash
mkdir -p app/hotspot
```

### Step 2: Create app/layout.tsx

```tsx
// /Users/phucvuong/Desktop/gocdecor/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SpaceShare - Transform Your Space Into Gold',
  description: 'Discover endless decor inspiration and monetize your style with affiliate links',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Step 3: Create app/page.tsx (Home route)

```tsx
// /Users/phucvuong/Desktop/gocdecor/app/page.tsx
import { HomePage } from '@/components/HomePage';

export default function Page() {
  return <HomePage />;
}
```

### Step 4: Create app/hotspot/page.tsx

```tsx
// /Users/phucvuong/Desktop/gocdecor/app/hotspot/page.tsx
import { HotspotEditorPage } from '@/components/HotspotEditorPage';

export default function Page() {
  return <HotspotEditorPage />;
}
```

### Step 5: Move globals.css

```bash
cp src/index.css app/globals.css
```

Content stays same - Tailwind directives + custom styles.

### Step 6: Move component directories

```bash
# Move directories to root
mv src/components components
mv src/hooks hooks
mv src/utils lib
mv src/types types

# Move page components to components/
mv src/pages/HomePage.tsx components/
mv src/pages/HotspotEditorPage.tsx components/
```

### Step 7: Update tailwind.config.js content paths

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
  // ... rest of config unchanged
};
```

### Step 8: Delete old src/ files

After Phase 6 verification:
```bash
rm -rf src/
rm index.html
rm vite.config.ts
rm postcss.config.js  # Already replaced with .mjs
```

---

## File Mapping Reference

| Old Path | New Path |
|----------|----------|
| `src/App.tsx` | DELETE |
| `src/main.tsx` | DELETE |
| `src/index.css` | `app/globals.css` |
| `src/pages/HomePage.tsx` | `components/HomePage.tsx` |
| `src/pages/HotspotEditorPage.tsx` | `components/HotspotEditorPage.tsx` |
| `src/components/*` | `components/*` |
| `src/hooks/*` | `hooks/*` |
| `src/utils/*` | `lib/*` |
| `src/types/*` | `types/*` |

---

## Todo List

- [ ] Create `app/` directory with subdirectories
- [ ] Create `app/layout.tsx` with metadata
- [ ] Create `app/page.tsx` (home route wrapper)
- [ ] Create `app/hotspot/page.tsx` (hotspot route wrapper)
- [ ] Copy `src/index.css` to `app/globals.css`
- [ ] Move `src/components/` to `/components/`
- [ ] Move `src/pages/*.tsx` to `/components/`
- [ ] Move `src/hooks/` to `/hooks/`
- [ ] Move `src/utils/` to `/lib/`
- [ ] Move `src/types/` to `/types/`
- [ ] Update `tailwind.config.js` content paths
- [ ] Delete `src/pages/index.ts` (barrel file not needed)

---

## Success Criteria

- [ ] `app/layout.tsx` exists with correct structure
- [ ] `app/page.tsx` imports HomePage component
- [ ] `app/hotspot/page.tsx` imports HotspotEditorPage component
- [ ] `app/globals.css` contains Tailwind directives
- [ ] All components accessible at `/components/`
- [ ] All hooks accessible at `/hooks/`
- [ ] Storage/export utils accessible at `/lib/`

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Import path breaks | Fix in Phase 3 with path aliases |
| Missing files | Double-check file mapping before delete |

---

## Notes

- Don't delete src/ yet - keep until Phase 6 verification
- Page components (HomePage, HotspotEditorPage) move to /components because they contain all the actual code; app/page.tsx just wraps them
