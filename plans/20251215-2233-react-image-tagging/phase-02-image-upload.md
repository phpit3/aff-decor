# Phase 02: Image Upload

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: [Phase 01](./phase-01-project-setup.md) completed
- **Related Docs**: [Annotation UX Research](./research/researcher-251215-annotation-ux-data.md)

## Overview

- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Estimated Complexity**: Medium

## Requirements

1. Drag-and-drop image upload
2. File picker button as alternative
3. Image preview on canvas
4. File validation (type, size)
5. Image dimension tracking for coordinate scaling

## Architecture

```
components/
├── ImageUploader.tsx       # Main upload component
│   ├── DropZone           # Drag-drop area
│   └── FileInput          # Hidden file input
├── AnnotationCanvas.tsx   # Konva Stage wrapper
│   └── ImageLayer         # Background image layer
```

**State Flow**:
```
User drops/selects file
  -> FileReader reads as DataURL
  -> Image loaded, dimensions captured
  -> State updated with imageUrl + dimensions
  -> Canvas renders image as background
```

## Implementation Steps

1. **Create ImageUploader component**
   ```tsx
   // src/components/ImageUploader.tsx
   interface ImageUploaderProps {
     onImageLoad: (image: ImageData) => void;
   }

   interface ImageData {
     url: string;
     name: string;
     width: number;
     height: number;
   }
   ```

2. **Implement drag-drop handlers**
   - `onDragOver`: Prevent default, set drop state
   - `onDragLeave`: Reset drop state
   - `onDrop`: Extract files, validate, process

3. **Implement file validation**
   ```typescript
   const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
   const MAX_SIZE_MB = 10;

   function validateFile(file: File): string | null {
     if (!ALLOWED_TYPES.includes(file.type)) {
       return 'Invalid file type. Use JPEG, PNG, or WebP.';
     }
     if (file.size > MAX_SIZE_MB * 1024 * 1024) {
       return `File too large. Maximum ${MAX_SIZE_MB}MB.`;
     }
     return null;
   }
   ```

4. **Load image and get dimensions**
   ```typescript
   function loadImage(file: File): Promise<ImageData> {
     return new Promise((resolve, reject) => {
       const reader = new FileReader();
       reader.onload = (e) => {
         const img = new Image();
         img.onload = () => {
           resolve({
             url: e.target?.result as string,
             name: file.name,
             width: img.width,
             height: img.height
           });
         };
         img.onerror = reject;
         img.src = e.target?.result as string;
       };
       reader.onerror = reject;
       reader.readAsDataURL(file);
     });
   }
   ```

5. **Create AnnotationCanvas component**
   ```tsx
   // src/components/AnnotationCanvas.tsx
   import { Stage, Layer, Image } from 'react-konva';

   interface AnnotationCanvasProps {
     imageUrl: string | null;
     width: number;
     height: number;
   }
   ```

6. **Load Konva Image from URL**
   ```typescript
   function useImage(url: string | null) {
     const [image, setImage] = useState<HTMLImageElement | null>(null);

     useEffect(() => {
       if (!url) return;
       const img = new window.Image();
       img.src = url;
       img.onload = () => setImage(img);
     }, [url]);

     return image;
   }
   ```

7. **Style drop zone with visual feedback**
   - Default: Dashed border, light background
   - Drag over: Highlighted border, darker background
   - Error: Red border, error message

8. **Integrate into App.tsx**
   ```tsx
   function App() {
     const [imageData, setImageData] = useState<ImageData | null>(null);

     return (
       <div>
         {!imageData ? (
           <ImageUploader onImageLoad={setImageData} />
         ) : (
           <AnnotationCanvas
             imageUrl={imageData.url}
             width={imageData.width}
             height={imageData.height}
           />
         )}
       </div>
     );
   }
   ```

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| src/components/ImageUploader.tsx | Create | Drag-drop upload component |
| src/components/AnnotationCanvas.tsx | Create | Konva Stage wrapper |
| src/hooks/useImage.ts | Create | Image loading hook |
| src/types/annotation.ts | Modify | Add ImageData interface |
| src/App.tsx | Modify | Integrate upload flow |

## Success Criteria

- [ ] Drag-drop uploads image successfully
- [ ] File picker button works as alternative
- [ ] Invalid files show error message
- [ ] Large files (>10MB) rejected with message
- [ ] Image displays correctly on Konva canvas
- [ ] Image dimensions correctly captured
- [ ] Drop zone shows visual feedback on drag

## Next Phase

[Phase 03: Polygon Drawing](./phase-03-polygon-drawing.md)
