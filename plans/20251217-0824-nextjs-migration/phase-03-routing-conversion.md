# Phase 3: Routing Conversion

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: High
**Status**: Pending
**Dependencies**: [Phase 2](./phase-02-structure-migration.md)

---

## Overview

Replace React Router DOM usage with Next.js navigation. Convert `useNavigate` to `useRouter`, `<Link to="">` to `<Link href="">`. Remove react-router-dom dependency.

---

## Key Insights

- `useNavigate()` from react-router-dom -> `useRouter()` from `next/navigation`
- `<Link to="">` -> `<Link href="">`
- No `BrowserRouter` wrapper needed - Next.js handles routing
- Programmatic navigation: `navigate('/path')` -> `router.push('/path')`

---

## Requirements

- Replace all react-router-dom imports with next/navigation
- Update Link components to Next.js format
- Update programmatic navigation calls
- Remove react-router-dom from package.json

---

## Related Files

| File | React Router Usage |
|------|-------------------|
| `components/HomePage.tsx` | `useNavigate`, `<Link>` (if any) |
| App.tsx (deleted) | `BrowserRouter`, `Routes`, `Route` |

---

## Current Usage Analysis

### HomePage.tsx

```tsx
// Current imports
import { useNavigate } from "react-router-dom";

// Current usage
const navigate = useNavigate();
// ...
onClick={() => navigate("/hotspot")}
```

### App.tsx (will be deleted)

```tsx
// This entire file is replaced by app/ structure
import { BrowserRouter, Routes, Route } from 'react-router-dom';
```

---

## Implementation Steps

### Step 1: Update HomePage.tsx navigation

**Before**:
```tsx
import { useNavigate } from "react-router-dom";

export function HomePage() {
  const navigate = useNavigate();
  // ...
  onClick={() => navigate("/hotspot")}
}
```

**After**:
```tsx
'use client';

import { useRouter } from "next/navigation";

export function HomePage() {
  const router = useRouter();
  // ...
  onClick={() => router.push("/hotspot")}
}
```

**Full diff for HomePage.tsx**:
```diff
+ 'use client';
+
  import {
    Camera,
    Tag,
    // ... other imports
  } from "lucide-react";
  import { useState } from "react";
- import { useNavigate } from "react-router-dom";
+ import { useRouter } from "next/navigation";
  import { useInView } from "../hooks/useInView";

  export function HomePage() {
-   const navigate = useNavigate();
+   const router = useRouter();
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    // ... rest of component

    // Button click handlers:
-   onClick={() => navigate("/hotspot")}
+   onClick={() => router.push("/hotspot")}
```

**Locations to update**:
1. Line ~120: "Start Sharing Now" button
2. Line ~548: "Create Your First Space" button

### Step 2: Update import paths with aliases

Update all components to use `@/` path alias:

**components/HomePage.tsx**:
```diff
- import { useInView } from "../hooks/useInView";
+ import { useInView } from "@/hooks/useInView";
```

**components/HotspotEditorPage.tsx**:
```diff
- import { useImageTags } from "../hooks/useImageTags";
- import { ImageUploader } from "../components/ImageUploader";
- import { TaggableImage } from "../components/TaggableImage";
- import { TagForm } from "../components/TagForm";
- import { Toolbar } from "../components/Toolbar";
- import { exportAsJson, importFromJson } from "../utils/export";
+ import { useImageTags } from "@/hooks/useImageTags";
+ import { ImageUploader } from "@/components/ImageUploader";
+ import { TaggableImage } from "@/components/TaggableImage";
+ import { TagForm } from "@/components/TagForm";
+ import { Toolbar } from "@/components/Toolbar";
+ import { exportAsJson, importFromJson } from "@/lib/export";
```

**hooks/useImageTags.ts**:
```diff
- import type { ImageTag, PendingTagPosition, ProductInfo } from '../types';
- import { saveToStorage, loadFromStorage, clearStorage } from '../utils/storage';
+ import type { ImageTag, PendingTagPosition, ProductInfo } from '@/types';
+ import { saveToStorage, loadFromStorage, clearStorage } from '@/lib/storage';
```

### Step 3: Update component imports

All components that import from other local files need path updates:

| File | Update Required |
|------|-----------------|
| `components/TaggableImage.tsx` | `../types` -> `@/types` |
| `components/Marker.tsx` | `../types` -> `@/types` |
| `components/TagForm.tsx` | `../types` -> `@/types` |
| `components/ProductTooltip.tsx` | `../types` -> `@/types` |
| `lib/storage.ts` | `../types` -> `@/types` |
| `lib/export.ts` | `../types` -> `@/types` |

### Step 4: Remove react-router-dom

```bash
npm uninstall react-router-dom
```

Update package.json - remove from dependencies:
```diff
  "dependencies": {
-   "react-router-dom": "^7.10.1",
  }
```

### Step 5: Delete obsolete files

```bash
rm src/App.tsx        # Routing now in app/ structure
rm src/main.tsx       # Entry point now handled by Next.js
rm src/pages/index.ts # Barrel export not needed
```

---

## Import Path Reference

| Pattern | Old | New |
|---------|-----|-----|
| Types | `../types` | `@/types` |
| Hooks | `../hooks/x` | `@/hooks/x` |
| Components | `../components/x` | `@/components/x` |
| Utils/Lib | `../utils/x` | `@/lib/x` |

---

## Todo List

- [ ] Add `'use client'` to `components/HomePage.tsx`
- [ ] Replace `useNavigate` with `useRouter` in HomePage
- [ ] Update navigate() calls to router.push()
- [ ] Update all import paths to use `@/` alias
  - [ ] components/HomePage.tsx
  - [ ] components/HotspotEditorPage.tsx
  - [ ] components/TaggableImage.tsx
  - [ ] components/Marker.tsx
  - [ ] components/TagForm.tsx
  - [ ] components/ProductTooltip.tsx
  - [ ] hooks/useImageTags.ts
  - [ ] lib/storage.ts
  - [ ] lib/export.ts
- [ ] Run `npm uninstall react-router-dom`
- [ ] Delete `src/App.tsx`, `src/main.tsx`, `src/pages/index.ts`

---

## Success Criteria

- [ ] No imports from `react-router-dom` in codebase
- [ ] All local imports use `@/` prefix
- [ ] `useRouter` from `next/navigation` used for navigation
- [ ] Clicking "Start Sharing Now" navigates to /hotspot
- [ ] No TypeScript errors on import paths

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Missed navigate() calls | Search: `grep -r "navigate\(" components/` |
| Broken imports | TypeScript will error on missing paths |

---

## Notes

- `useRouter` must be used in Client Components only
- `router.push()` is identical behavior to `navigate()`
- `router.replace()` available if needed (no history entry)
