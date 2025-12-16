# Image Hotspot/Product Tagging Application

**Date**: 2025-12-15
**Status**: Planning
**Priority**: High

## Overview

Simple React application for tagging products/items in interior design images. Users click on image locations to add product name markers that display on hover.

## Tech Stack

| Category | Technology | Rationale |
|----------|------------|-----------|
| Framework | React 18 + TypeScript | Type safety, modern hooks |
| Bundler | Vite | Fast dev server, optimized builds |
| Styling | Tailwind CSS | Rapid UI development |
| Storage | localStorage | No backend needed |

## Architecture

```
src/
├── components/
│   ├── ImageUploader.tsx      # Drag-drop + file picker
│   ├── TaggableImage.tsx      # Image container with click handling
│   ├── Marker.tsx             # Hotspot marker with tooltip
│   └── TagForm.tsx            # Popup form for entering tag name
├── hooks/
│   └── useImageTags.ts        # Tag state + localStorage sync
├── types/
│   └── index.ts               # TypeScript interfaces
├── utils/
│   └── storage.ts             # localStorage helpers
└── App.tsx
```

## Data Model

```typescript
interface ImageTag {
  id: string;
  x: number;      // 0-100 percentage
  y: number;      // 0-100 percentage
  label: string;
  createdAt: number;
}

interface TaggedImage {
  id: string;
  src: string;    // base64 or blob URL
  tags: ImageTag[];
}
```

## Phases

| Phase | Name | Complexity | Est. Time |
|-------|------|------------|-----------|
| [01](./phase-01-project-setup.md) | Project Setup | Simple | 1h |
| [02](./phase-02-core-features.md) | Core Features | Medium | 4h |
| [03](./phase-03-persistence-export.md) | Persistence & Export | Simple | 2h |

**Total Estimate**: ~7 hours

## Success Criteria

- [ ] Upload images via drag-drop or file picker
- [ ] Click on image to add marker with product name
- [ ] Hover/click marker to see product name tooltip
- [ ] Edit and delete existing markers
- [ ] Data persists across page refresh
- [ ] Export tags as JSON file
