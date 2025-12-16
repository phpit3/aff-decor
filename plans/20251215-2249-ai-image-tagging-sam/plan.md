# AI-Powered Image Tagging with SAM

**Date**: 2025-12-15
**Status**: Planning
**Priority**: High

## Overview

Browser-based image tagging application using Segment Anything Model (SAM) for click-to-select object segmentation. Fully client-side, privacy-first architecture.

## Tech Stack

| Category | Technology | Rationale |
|----------|------------|-----------|
| Framework | React 18 + TypeScript | Type safety, modern patterns |
| Bundler | Vite | Fast dev, optimal builds |
| AI Model | SlimSAM via Transformers.js | Client-side, 5.5M params, ~22MB |
| Compression | lz-string | localStorage optimization |
| Export | COCO RLE JSON | Industry standard |

## Architecture

```
+------------------+     +------------------+     +------------------+
|   Image Upload   | --> |   SAM Pipeline   | --> |  Mask Manager    |
|  (drag-drop/pick)|     | (embed + decode) |     | (RLE + tags)     |
+------------------+     +------------------+     +------------------+
        |                        |                        |
        v                        v                        v
+------------------+     +------------------+     +------------------+
|  Canvas Layer    | <-- |  Mask Overlay    | <-- |  Tag Labels      |
|  (base image)    |     |  (semi-transparent)   |  (positioned)    |
+------------------+     +------------------+     +------------------+
                                 |
                                 v
                    +---------------------------+
                    |    Persistence Layer      |
                    | (localStorage + export)   |
                    +---------------------------+
```

## Data Flow

1. User uploads image -> Canvas renders base
2. User clicks on object -> SAM generates mask candidates
3. User selects mask -> Assigns text tag
4. Mask encoded (RLE) -> Compressed (lz-string) -> localStorage
5. Export -> COCO JSON format

## Phases

| Phase | Name | Complexity | Est. Time |
|-------|------|------------|-----------|
| [01](./phase-01-project-setup.md) | Project Setup | Simple | 2h |
| [02](./phase-02-image-upload-canvas.md) | Image Upload & Canvas | Simple | 3h |
| [03](./phase-03-sam-integration.md) | SAM Integration | Complex | 6h |
| [04](./phase-04-mask-display-tagging.md) | Mask Display & Tagging | Medium | 4h |
| [05](./phase-05-persistence-export.md) | Persistence & Export | Medium | 3h |

**Total Estimate**: ~18 hours

## Key Decisions

1. **Full client-side**: No backend needed for MVP, privacy-first
2. **SlimSAM over MobileSAM**: Better Transformers.js support
3. **RLE + lz-string**: 85% storage reduction vs raw binary
4. **Canvas over SVG**: Better performance for mask rendering

## Research References

- [SAM Integration Research](./research/researcher-251215-sam-integration.md)
- [Mask Storage Research](./research/researcher-251215-mask-storage-display.md)

## Success Criteria

- [ ] Image upload works (drag-drop + file picker)
- [ ] Click on object segments boundary within 500ms
- [ ] Tags persist across page refresh
- [ ] COCO JSON export/import functional
- [ ] Works on Chrome 120+, Firefox 121+, Safari 17+
