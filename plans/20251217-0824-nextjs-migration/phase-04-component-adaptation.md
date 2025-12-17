# Phase 4: Component Adaptation

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: High
**Status**: Pending
**Dependencies**: [Phase 3](./phase-03-routing-conversion.md)

---

## Overview

Add `'use client'` directive to all components using React hooks, browser APIs, or event handlers. Guard localStorage/window access with useEffect to prevent SSR errors.

---

## Key Insights

- All components in this project use hooks/events -> all need `'use client'`
- localStorage accessed in useImageTags.ts - needs SSR guard
- window.matchMedia in useInView.ts - needs SSR guard
- react-zoom-pan-pinch uses refs/events - needs client boundary

---

## Requirements

- Add `'use client'` to all interactive components
- Wrap localStorage calls in useEffect (already done in useImageTags)
- Guard window/document access in hooks
- Ensure third-party libs work in client context

---

## Component Analysis

| Component | Needs 'use client' | Reason |
|-----------|-------------------|--------|
| HomePage.tsx | Yes | useState, useRouter, useInView |
| HotspotEditorPage.tsx | Yes | useCallback, useImageTags |
| Toolbar.tsx | Yes | useState, useEffect, useCallback |
| TaggableImage.tsx | Yes | useCallback, useRef, react-zoom-pan-pinch |
| TagForm.tsx | Yes | useState, form handlers |
| Marker.tsx | Yes | useState, click handlers |
| ImageUploader.tsx | Yes | useCallback, file input handlers |
| ProductTooltip.tsx | Yes | useState, event handlers |

| Hook | Browser API Used |
|------|-----------------|
| useImageTags.ts | localStorage |
| useInView.ts | IntersectionObserver, window.matchMedia |

---

## Implementation Steps

### Step 1: Add 'use client' to all components

Add as first line (before any imports):

**components/HomePage.tsx**:
```tsx
'use client';

import { Camera, Tag, ... } from "lucide-react";
// rest of file
```

**components/HotspotEditorPage.tsx**:
```tsx
'use client';

import { useCallback } from "react";
// rest of file
```

**components/Toolbar.tsx**:
```tsx
'use client';

import { Camera } from "lucide-react";
// rest of file
```

**components/TaggableImage.tsx**:
```tsx
'use client';

import { useCallback, useRef, type MouseEvent, type TouchEvent } from "react";
// rest of file
```

**components/TagForm.tsx**:
```tsx
'use client';

// imports...
```

**components/Marker.tsx**:
```tsx
'use client';

// imports...
```

**components/ImageUploader.tsx**:
```tsx
'use client';

// imports...
```

**components/ProductTooltip.tsx**:
```tsx
'use client';

// imports...
```

### Step 2: Guard localStorage in useImageTags

**Current code (already safe)**:
```tsx
// hooks/useImageTags.ts
useEffect(() => {
  const saved = loadFromStorage();  // localStorage access in useEffect - OK
  // ...
}, []);
```

The hook already guards localStorage with useEffect. No changes needed.

**lib/storage.ts** - add safety check:
```tsx
// /Users/phucvuong/Desktop/gocdecor/lib/storage.ts
const STORAGE_KEY = 'gocdecor-image-tags';

export function saveToStorage(image: string | null, tags: ImageTag[]): void {
  if (typeof window === 'undefined') return; // SSR guard
  try {
    const data: StoredData = {
      image,
      tags,
      updatedAt: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function loadFromStorage(): StoredData | null {
  if (typeof window === 'undefined') return null; // SSR guard
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as StoredData;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
}

export function clearStorage(): void {
  if (typeof window === 'undefined') return; // SSR guard
  localStorage.removeItem(STORAGE_KEY);
}
```

### Step 3: Guard window in useInView

**Current code has window access**:
```tsx
// hooks/useInView.ts
useEffect(() => {
  // ...
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
```

Already in useEffect - safe. But add explicit guard for extra safety:

```tsx
// hooks/useInView.ts
'use client';  // Add this - hook uses browser APIs

import { useEffect, useRef, useState } from "react";

// ... rest unchanged (already guarded by useEffect)
```

### Step 4: Verify third-party library compatibility

**react-zoom-pan-pinch**: Uses refs and DOM manipulation
- Already client-side only (wrapped in 'use client' component)
- No special handling needed

**react-modal-sheet**: Uses DOM APIs
- Must be in 'use client' component
- Currently used in TagForm or Marker (verify usage)

**@headlessui/react**: Supports both RSC and client
- Works automatically

**lucide-react**: Pure React components
- Works in both contexts

### Step 5: Verify window.confirm usage

**Toolbar.tsx** line 56:
```tsx
if (window.confirm("Clear all data?")) {
```

**HotspotEditorPage.tsx** line 74:
```tsx
if (window.confirm("This will clear existing tags. Continue?")) {
```

Both are in event handlers within 'use client' components - safe.

---

## Files to Modify

| File | Change |
|------|--------|
| components/HomePage.tsx | Add `'use client'` |
| components/HotspotEditorPage.tsx | Add `'use client'` |
| components/Toolbar.tsx | Add `'use client'` |
| components/TaggableImage.tsx | Add `'use client'` |
| components/TagForm.tsx | Add `'use client'` |
| components/Marker.tsx | Add `'use client'` |
| components/ImageUploader.tsx | Add `'use client'` |
| components/ProductTooltip.tsx | Add `'use client'` |
| hooks/useInView.ts | Add `'use client'` |
| lib/storage.ts | Add `typeof window` guards |

---

## Todo List

- [ ] Add `'use client'` to components/HomePage.tsx
- [ ] Add `'use client'` to components/HotspotEditorPage.tsx
- [ ] Add `'use client'` to components/Toolbar.tsx
- [ ] Add `'use client'` to components/TaggableImage.tsx
- [ ] Add `'use client'` to components/TagForm.tsx
- [ ] Add `'use client'` to components/Marker.tsx
- [ ] Add `'use client'` to components/ImageUploader.tsx
- [ ] Add `'use client'` to components/ProductTooltip.tsx
- [ ] Add `'use client'` to hooks/useInView.ts
- [ ] Add SSR guards to lib/storage.ts
- [ ] Verify no window/document access outside useEffect/handlers

---

## Success Criteria

- [ ] All components have `'use client'` as first line
- [ ] `npm run dev` starts without hydration errors
- [ ] No "window is not defined" errors
- [ ] No "localStorage is not defined" errors
- [ ] All hooks work correctly in browser

---

## Risk Assessment

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Hydration mismatch | Low | All state initialized same server/client |
| Third-party SSR error | Medium | 'use client' boundary isolates |
| Animation timing | Low | Same Tailwind config preserved |

---

## Notes

- `'use client'` must be FIRST line, before imports
- Hooks that use browser APIs should also have `'use client'`
- Components imported into 'use client' components automatically become client
- No need to add 'use client' to types/ or pure utility functions
