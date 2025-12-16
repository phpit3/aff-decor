# Phase 3: Vibrant Image Uploader

**File**: `/Users/phucvuong/Desktop/gocdecor/src/components/ImageUploader.tsx`

## 3.1 Visual Design

```
┌─────────────────────────────────────┐
│  ╭─────────────────────────────╮    │ ← Gradient border (2px)
│  │                             │    │
│  │     ☁️ (animated icon)     │    │
│  │                             │    │
│  │   Drop image here or tap    │    │
│  │   PNG, JPG up to 10MB       │    │
│  │                             │    │
│  ╰─────────────────────────────╯    │
└─────────────────────────────────────┘

States:
- Default: Dashed gradient border
- Drag over: Solid gradient bg, scale up
- Loading: Spinner animation
```

## 3.2 Implementation

```tsx
// ImageUploader.tsx - Key changes

import { useCallback, useState, type DragEvent, type ChangeEvent } from "react";

interface ImageUploaderProps {
  onImageSelect: (src: string) => void;
}

export function ImageUploader({ onImageSelect }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("Image must be under 10MB");
      return;
    }

    setIsLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string") {
        onImageSelect(result);
      }
      setIsLoading(false);
    };
    reader.onerror = () => setIsLoading(false);
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const handleFileInput = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => document.getElementById("image-file-input")?.click()}
      className={`
        relative overflow-hidden rounded-2xl cursor-pointer
        transition-all duration-300
        ${isDragging
          ? "bg-gradient-vibrant scale-[1.02] shadow-2xl"
          : "bg-gradient-to-r from-coral-500 via-purple-500 to-teal-400 p-[2px]"
        }
      `}
    >
      <div
        className={`
          rounded-[14px] p-8 md:p-12 text-center
          transition-all duration-300
          ${isDragging
            ? "bg-white/20 backdrop-blur-sm"
            : "bg-white hover:bg-slate-50"
          }
        `}
      >
        <input
          id="image-file-input"
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileInput}
        />

        {isLoading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-coral-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-600">Processing image...</p>
          </div>
        ) : (
          <>
            {/* Animated cloud icon */}
            <div className={`mx-auto w-16 h-16 mb-4 motion-safe:animate-bounce ${isDragging ? "text-white" : "text-coral-400"}`}>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
            </div>

            <p className={`text-lg font-medium ${isDragging ? "text-white" : "text-slate-700"}`}>
              {isDragging ? "Drop to upload!" : "Drop image here or tap to upload"}
            </p>
            <p className={`mt-2 text-sm ${isDragging ? "text-white/80" : "text-slate-400"}`}>
              PNG, JPG, GIF up to 10MB
            </p>
          </>
        )}
      </div>
    </div>
  );
}
```

## 3.3 Key Changes

| Before | After |
|--------|-------|
| `border-dashed border-gray-300` | Gradient border with inner white bg |
| No drag state feedback | Scale + gradient fill on drag |
| No loading state | Spinner animation during file read |
| Gray icon | Coral animated bouncing icon |
| Basic hover | Scale transform + shadow on hover |

## 3.4 Verification

- [ ] Gradient border renders correctly
- [ ] Drag-over state shows gradient fill
- [ ] Loading spinner appears during file processing
- [ ] Icon bounces with motion-safe
- [ ] Touch tap triggers file picker on mobile
- [ ] Works with both drag-drop and click
