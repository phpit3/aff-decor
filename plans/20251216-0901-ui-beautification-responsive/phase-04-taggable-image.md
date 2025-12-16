# Phase 4: Taggable Image with Pinch-Zoom

**File**: `/Users/phucvuong/Desktop/gocdecor/src/components/TaggableImage.tsx`
**Dependency**: `npm install react-zoom-pan-pinch`

## 4.1 Mobile Interaction Model

```
Single tap:      Place marker at tap position
Pinch zoom:      Zoom in/out (handled by library)
Two-finger pan:  Move zoomed image
Double tap:      Reset zoom to 1x
```

## 4.2 Implementation

```tsx
// TaggableImage.tsx

import { useCallback, useRef, type MouseEvent, type PointerEvent } from "react";
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch";
import type { ImageTag } from "../types";
import { Marker } from "./Marker";

interface TaggableImageProps {
  src: string;
  tags: ImageTag[];
  onAddTag: (x: number, y: number) => void;
  onEditTag: (id: string) => void;
  onDeleteTag: (id: string) => void;
}

function ZoomControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="absolute bottom-4 right-4 z-20 flex gap-2">
      <button onClick={() => zoomIn()} className="btn-icon bg-white/90 shadow-lg hover:bg-white" aria-label="Zoom in">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
      <button onClick={() => zoomOut()} className="btn-icon bg-white/90 shadow-lg hover:bg-white" aria-label="Zoom out">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
        </svg>
      </button>
      <button onClick={() => resetTransform()} className="btn-icon bg-white/90 shadow-lg hover:bg-white" aria-label="Reset zoom">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      </button>
    </div>
  );
}

export function TaggableImage({ src, tags, onAddTag, onEditTag, onDeleteTag }: TaggableImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<number>(0);
  const isPanningRef = useRef(false);

  const handleImageClick = useCallback((event: MouseEvent<HTMLImageElement>) => {
    // Prevent tag placement if panning occurred
    if (isPanningRef.current) {
      isPanningRef.current = false;
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    onAddTag(x, y);
  }, [onAddTag]);

  // Track panning state to prevent tag placement after pan
  const handlePanningStart = useCallback(() => {
    isPanningRef.current = true;
  }, []);

  const handlePanningStop = useCallback(() => {
    // Small delay to let click handler check panning state
    setTimeout(() => { isPanningRef.current = false; }, 100);
  }, []);

  return (
    <div className="relative w-full max-w-full overflow-hidden rounded-xl bg-slate-100">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit
        doubleClick={{ mode: "reset" }}
        panning={{ velocityDisabled: true }}
        onPanningStart={handlePanningStart}
        onPanningStop={handlePanningStop}
      >
        <ZoomControls />
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%" }}
          contentStyle={{ width: "100%", height: "100%" }}
        >
          <div ref={containerRef} className="relative inline-block w-full">
            <img
              src={src}
              alt="Taggable"
              onClick={handleImageClick}
              className="w-full h-auto cursor-crosshair select-none"
              draggable={false}
            />

            {/* Markers positioned absolutely */}
            {tags.map((tag) => (
              <Marker
                key={tag.id}
                tag={tag}
                onEdit={() => onEditTag(tag.id)}
                onDelete={() => onDeleteTag(tag.id)}
              />
            ))}
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* Mobile hint */}
      <div className="md:hidden absolute top-4 left-4 z-20 px-3 py-1.5 bg-black/60 text-white text-xs rounded-full">
        Pinch to zoom • Tap to tag
      </div>
    </div>
  );
}
```

## 4.3 Key Changes

| Before | After |
|--------|-------|
| No zoom support | Pinch-zoom via react-zoom-pan-pinch |
| `inline-block` layout | Full width responsive |
| No zoom controls | Floating +/−/reset buttons |
| Overflow issues | `overflow-hidden rounded-xl` |
| No mobile hints | Hint overlay on mobile |
| Click always adds tag | Detects panning vs tap |

## 4.4 Touch Behavior Notes

- `doubleClick.mode: "reset"` → Double-tap resets zoom
- `panning.velocityDisabled: true` → Stops momentum scroll (cleaner UX)
- Panning detection prevents accidental tag placement during pan gestures
- Markers scale with zoom since inside TransformComponent

## 4.5 Verification

- [ ] Pinch-zoom works on mobile
- [ ] Zoom controls appear and function
- [ ] Double-tap resets zoom
- [ ] Single tap still places markers
- [ ] Markers stay positioned correctly when zoomed
- [ ] Pan gesture doesn't place marker
- [ ] Mobile hint visible on small screens
