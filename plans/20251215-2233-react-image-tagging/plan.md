# React Image Tagging Application Plan

**Created**: 2025-12-15
**Status**: Pending
**Estimated Duration**: 2-3 weeks

---

## Overview

Build a React-based image tagging application enabling users to upload images, draw freeform polygons, assign text tags, and persist/export data locally.

## Tech Stack

| Category | Technology | Rationale |
|----------|------------|-----------|
| Framework | React 18 + TypeScript | Type safety, modern hooks |
| Build | Vite | Fast HMR, optimized builds |
| Canvas | Konva.js + react-konva | Best polygon support, active maintenance |
| State | useReducer + Immer | Undo/redo history tracking |
| Storage | localStorage | No backend required |
| Styling | Tailwind CSS | Rapid UI development |

## Architecture

```
src/
├── components/
│   ├── ImageUploader.tsx      # Drag-drop + file picker
│   ├── AnnotationCanvas.tsx   # Konva stage + layers
│   ├── PolygonLayer.tsx       # Polygon rendering
│   ├── TagInput.tsx           # Tag assignment UI
│   └── TagList.tsx            # Tag management sidebar
├── hooks/
│   ├── useAnnotationState.ts  # Reducer + history
│   └── useLocalStorage.ts     # Persistence hook
├── types/
│   └── annotation.ts          # TypeScript interfaces
├── utils/
│   ├── geometry.ts            # Polygon calculations
│   └── export.ts              # JSON export/import
└── App.tsx
```

## Phases

| Phase | Description | Status | Link |
|-------|-------------|--------|------|
| 01 | Project Setup | Pending | [phase-01](./phase-01-project-setup.md) |
| 02 | Image Upload | Pending | [phase-02](./phase-02-image-upload.md) |
| 03 | Polygon Drawing | Pending | [phase-03](./phase-03-polygon-drawing.md) |
| 04 | Tagging System | Pending | [phase-04](./phase-04-tagging-system.md) |
| 05 | Persistence & Export | Pending | [phase-05](./phase-05-persistence-export.md) |

## Data Structure

```typescript
interface Annotation {
  id: string;
  imageId: string;
  polygons: Polygon[];
}

interface Polygon {
  id: string;
  points: [number, number][];
  tag: string;
  color: string;
}
```

## Research References

- [Polygon Libraries Research](./research/researcher-251215-polygon-libraries.md)
- [Annotation UX & Data Patterns](./research/researcher-251215-annotation-ux-data.md)

## Success Criteria

1. Upload images via drag-drop or file picker
2. Draw freeform polygons with click-to-add-point, click-first-point-to-close
3. Assign/edit/delete text tags on polygons
4. Persist annotations in localStorage
5. Export/import annotations as JSON
