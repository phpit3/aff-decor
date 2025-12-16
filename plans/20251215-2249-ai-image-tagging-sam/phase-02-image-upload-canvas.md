# Phase 02: Image Upload & Canvas

## Context
- Parent: [plan.md](./plan.md)
- Dependencies: Phase 01 (project setup)
- Docs: docs/code-standards.md

## Overview
- Date: 2025-12-15
- Priority: High
- Status: Pending
- Complexity: Simple

## Key Insights

Canvas rendering outperforms SVG for mask overlays (100+ masks at 60fps). Image must be resized to 1024x1024 for SAM input while preserving original aspect ratio for display.

## Requirements

1. Drag-and-drop image upload zone
2. File picker fallback button
3. Canvas-based image display with proper scaling
4. Coordinate transformation (display <-> SAM 1024x1024)
5. Loading states and error handling

## Architecture

```
+------------------+
|  ImageUpload     |
|  (drop zone)     |
+--------+---------+
         |
         v
+------------------+
|  useImageLoader  |
|  (load + resize) |
+--------+---------+
         |
         v
+------------------+     +------------------+
|  ImageCanvas     | --> |  CanvasContext   |
|  (display layer) |     |  (2D rendering)  |
+------------------+     +------------------+
         |
         v
+------------------+
|  CoordTransform  |
|  (display<->SAM) |
+------------------+
```

## Implementation Steps

### Step 1: Create ImageUpload Component
```typescript
// src/components/image-upload/image-upload.tsx
interface ImageUploadProps {
  onImageLoad: (image: LoadedImage) => void;
  isDisabled?: boolean;
}

export function ImageUpload({ onImageLoad, isDisabled }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer?.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  // Implementation details...
}
```

### Step 2: Create useImageLoader Hook
```typescript
// src/hooks/use-image-loader.ts
interface LoadedImage {
  id: string;
  filename: string;
  originalUrl: string;      // Full resolution
  displayUrl: string;       // Display size
  samUrl: string;           // 1024x1024 for SAM
  width: number;            // Original width
  height: number;           // Original height
  displayWidth: number;     // Scaled for canvas
  displayHeight: number;
}

export function useImageLoader() {
  const [image, setImage] = useState<LoadedImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const loadImage = async (file: File): Promise<void> => {
    // 1. Create object URL
    // 2. Load into Image element
    // 3. Resize for SAM (1024x1024 with padding)
    // 4. Calculate display dimensions
  };

  return { image, isLoading, error, loadImage };
}
```

### Step 3: Create ImageCanvas Component
```typescript
// src/components/canvas/image-canvas.tsx
interface ImageCanvasProps {
  image: LoadedImage;
  onClick?: (point: { x: number; y: number; samX: number; samY: number }) => void;
  children?: React.ReactNode; // For mask overlay
}

export function ImageCanvas({ image, onClick, children }: ImageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw image on mount and when image changes
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, image.displayWidth, image.displayHeight);
    };
    img.src = image.displayUrl;
  }, [image]);

  // Handle click with coordinate transformation
  const handleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const displayX = e.clientX - rect.left;
    const displayY = e.clientY - rect.top;
    const { samX, samY } = transformToSAM(displayX, displayY, image);

    onClick?.({ x: displayX, y: displayY, samX, samY });
  };

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        width={image.displayWidth}
        height={image.displayHeight}
        onClick={handleClick}
      />
      {children}
    </div>
  );
}
```

### Step 4: Coordinate Transformation Utility
```typescript
// src/utils/coord-transform.ts
const SAM_SIZE = 1024;

export function transformToSAM(
  displayX: number,
  displayY: number,
  image: LoadedImage
): { samX: number; samY: number } {
  // Calculate scale factors
  const scaleX = SAM_SIZE / image.displayWidth;
  const scaleY = SAM_SIZE / image.displayHeight;

  // Handle aspect ratio padding
  const aspectRatio = image.width / image.height;
  let offsetX = 0, offsetY = 0;

  if (aspectRatio > 1) {
    // Landscape: pad top/bottom
    offsetY = (SAM_SIZE - (SAM_SIZE / aspectRatio)) / 2;
  } else {
    // Portrait: pad left/right
    offsetX = (SAM_SIZE - (SAM_SIZE * aspectRatio)) / 2;
  }

  return {
    samX: displayX * scaleX + offsetX,
    samY: displayY * scaleY + offsetY
  };
}

export function transformFromSAM(
  samX: number,
  samY: number,
  image: LoadedImage
): { displayX: number; displayY: number } {
  // Inverse transformation for mask rendering
}
```

### Step 5: Image Resizing for SAM
```typescript
// src/utils/image-resizer.ts
export async function resizeForSAM(imageUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d')!;

      // Fill with padding color (black or white)
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, 1024, 1024);

      // Calculate fit dimensions
      const scale = Math.min(1024 / img.width, 1024 / img.height);
      const width = img.width * scale;
      const height = img.height * scale;
      const x = (1024 - width) / 2;
      const y = (1024 - height) / 2;

      ctx.drawImage(img, x, y, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.9));
    };
    img.src = imageUrl;
  });
}
```

## Files to Create

| File | Purpose | Lines Est. |
|------|---------|-----------|
| `src/components/image-upload/image-upload.tsx` | Drop zone + file picker | 80 |
| `src/components/image-upload/index.ts` | Export barrel | 5 |
| `src/components/canvas/image-canvas.tsx` | Canvas rendering | 70 |
| `src/components/canvas/index.ts` | Export barrel | 5 |
| `src/hooks/use-image-loader.ts` | Image loading hook | 60 |
| `src/utils/coord-transform.ts` | Coordinate utilities | 50 |
| `src/utils/image-resizer.ts` | SAM resize utility | 40 |

## Success Criteria

- [ ] Drag-drop accepts image files (jpg, png, webp)
- [ ] File picker opens and loads images
- [ ] Canvas displays image at correct aspect ratio
- [ ] Click coordinates map correctly to SAM 1024x1024 space
- [ ] Large images (>4000px) handle without memory issues
- [ ] Loading indicator shows during image processing

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Memory for large images | High | Resize immediately, revoke URLs |
| Canvas size limits | Medium | Cap display size at 1000px max |
| CORS issues | Low | Use object URLs, not external URLs |

## Next Phase

[Phase 03: SAM Integration](./phase-03-sam-integration.md)
