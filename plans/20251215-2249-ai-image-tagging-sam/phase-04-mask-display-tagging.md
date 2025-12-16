# Phase 04: Mask Display & Tagging

## Context
- Parent: [plan.md](./plan.md)
- Dependencies: Phase 02 (canvas), Phase 03 (SAM masks)
- Docs: docs/code-standards.md, research/researcher-251215-mask-storage-display.md

## Overview
- Date: 2025-12-15
- Priority: High
- Status: Pending
- Complexity: Medium

## Key Insights

From research:
- Canvas overlays outperform SVG for multiple masks (60fps at 100+ masks)
- Semi-transparent colored overlays work best for visibility
- Tag labels positioned at mask centroid
- Each mask gets unique color from palette

## Requirements

1. Canvas overlay layer for mask rendering
2. Semi-transparent colored mask display
3. Tag input modal after mask selection
4. Tag label display at mask centroid
5. Tag panel for viewing/editing/deleting tags
6. Hover highlight on masks

## Architecture

```
+------------------+     +------------------+
|  MaskOverlay     | --> |  MaskRenderer    |
|  (canvas layer)  |     |  (draw masks)    |
+--------+---------+     +--------+---------+
         |                        |
         v                        v
+------------------+     +------------------+
|  TagLabels       |     |  HoverDetector   |
|  (positioned)    |     |  (point-in-mask) |
+--------+---------+     +------------------+
         |
         v
+------------------+     +------------------+
|  TagInput        | --> |  TagPanel        |
|  (modal dialog)  |     |  (sidebar list)  |
+------------------+     +------------------+
```

## Implementation Steps

### Step 1: Create MaskOverlay Component
```typescript
// src/components/mask-overlay/mask-overlay.tsx
interface MaskOverlayProps {
  masks: MaskData[];
  imageWidth: number;
  imageHeight: number;
  hoveredMaskId: string | null;
  onMaskClick?: (maskId: string) => void;
}

export function MaskOverlay({
  masks,
  imageWidth,
  imageHeight,
  hoveredMaskId,
  onMaskClick,
}: MaskOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, imageWidth, imageHeight);

    // Draw each mask
    masks.filter(m => m.isVisible).forEach(mask => {
      const isHovered = mask.id === hoveredMaskId;
      renderMaskToCanvas(ctx, mask, imageWidth, imageHeight, isHovered);
    });
  }, [masks, imageWidth, imageHeight, hoveredMaskId]);

  return (
    <canvas
      ref={canvasRef}
      width={imageWidth}
      height={imageHeight}
      className="mask-overlay-canvas"
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
    />
  );
}
```

### Step 2: Create Mask Rendering Utility
```typescript
// src/utils/mask-renderer.ts
import LZString from 'lz-string';

const COLOR_PALETTE = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F8B500', '#00CED1',
];

export function getColorForIndex(index: number): string {
  return COLOR_PALETTE[index % COLOR_PALETTE.length];
}

export function renderMaskToCanvas(
  ctx: CanvasRenderingContext2D,
  mask: MaskData,
  canvasWidth: number,
  canvasHeight: number,
  isHovered: boolean
): void {
  // Decode RLE from compressed string
  const rleData = decodeRLE(mask.rle);

  // Create ImageData for mask
  const imageData = ctx.createImageData(canvasWidth, canvasHeight);
  const color = hexToRgb(mask.color);
  const alpha = isHovered ? 0.6 : 0.4;

  // Fill pixels where mask is active
  for (let i = 0; i < rleData.length; i++) {
    if (rleData[i] === 1) {
      const idx = i * 4;
      imageData.data[idx] = color.r;
      imageData.data[idx + 1] = color.g;
      imageData.data[idx + 2] = color.b;
      imageData.data[idx + 3] = Math.floor(alpha * 255);
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // Draw border for hovered mask
  if (isHovered) {
    drawMaskBorder(ctx, rleData, canvasWidth, canvasHeight, mask.color);
  }
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : { r: 255, g: 0, b: 0 };
}
```

### Step 3: Create TagInput Modal
```typescript
// src/components/tag-input/tag-input.tsx
interface TagInputProps {
  isOpen: boolean;
  onSubmit: (label: string) => void;
  onCancel: () => void;
  suggestedTags?: string[];
}

export function TagInput({ isOpen, onSubmit, onCancel, suggestedTags = [] }: TagInputProps) {
  const [label, setLabel] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setLabel('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (label.trim()) {
      onSubmit(label.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="tag-input-overlay" onClick={onCancel}>
      <form
        className="tag-input-modal"
        onClick={e => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h3>Add Tag</h3>
        <input
          ref={inputRef}
          type="text"
          value={label}
          onChange={e => setLabel(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter tag name..."
          maxLength={50}
        />
        {suggestedTags.length > 0 && (
          <div className="suggested-tags">
            {suggestedTags.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => onSubmit(tag)}
                className="suggested-tag"
              >
                {tag}
              </button>
            ))}
          </div>
        )}
        <div className="tag-input-actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="submit" disabled={!label.trim()}>Add Tag</button>
        </div>
      </form>
    </div>
  );
}
```

### Step 4: Create TagLabels Component
```typescript
// src/components/tag-labels/tag-labels.tsx
interface TagLabelsProps {
  masks: MaskData[];
  imageWidth: number;
  imageHeight: number;
  onLabelClick?: (maskId: string) => void;
}

export function TagLabels({ masks, imageWidth, imageHeight, onLabelClick }: TagLabelsProps) {
  return (
    <div
      className="tag-labels-container"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: imageWidth,
        height: imageHeight,
        pointerEvents: 'none',
      }}
    >
      {masks.filter(m => m.isVisible && m.label).map(mask => {
        const centroid = calculateCentroid(mask);
        return (
          <div
            key={mask.id}
            className="tag-label"
            style={{
              position: 'absolute',
              left: centroid.x,
              top: centroid.y,
              transform: 'translate(-50%, -50%)',
              backgroundColor: mask.color,
              pointerEvents: 'auto',
            }}
            onClick={() => onLabelClick?.(mask.id)}
          >
            {mask.label}
          </div>
        );
      })}
    </div>
  );
}

function calculateCentroid(mask: MaskData): { x: number; y: number } {
  // Use bbox center as approximation
  return {
    x: mask.bbox[0] + mask.bbox[2] / 2,
    y: mask.bbox[1] + mask.bbox[3] / 2,
  };
}
```

### Step 5: Create TagPanel Sidebar
```typescript
// src/components/tag-panel/tag-panel.tsx
interface TagPanelProps {
  masks: MaskData[];
  onToggleVisibility: (maskId: string) => void;
  onDeleteMask: (maskId: string) => void;
  onEditLabel: (maskId: string, newLabel: string) => void;
  onHighlight: (maskId: string | null) => void;
}

export function TagPanel({
  masks,
  onToggleVisibility,
  onDeleteMask,
  onEditLabel,
  onHighlight,
}: TagPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (mask: MaskData) => {
    setEditingId(mask.id);
    setEditValue(mask.label);
  };

  const handleEditSave = (maskId: string) => {
    if (editValue.trim()) {
      onEditLabel(maskId, editValue.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="tag-panel">
      <h3>Tags ({masks.length})</h3>
      {masks.length === 0 ? (
        <p className="no-tags">Click on objects in the image to add tags</p>
      ) : (
        <ul className="tag-list">
          {masks.map(mask => (
            <li
              key={mask.id}
              className="tag-item"
              onMouseEnter={() => onHighlight(mask.id)}
              onMouseLeave={() => onHighlight(null)}
            >
              <div
                className="tag-color"
                style={{ backgroundColor: mask.color }}
              />
              {editingId === mask.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  onBlur={() => handleEditSave(mask.id)}
                  onKeyDown={e => e.key === 'Enter' && handleEditSave(mask.id)}
                  autoFocus
                />
              ) : (
                <span
                  className="tag-label-text"
                  onDoubleClick={() => handleEditStart(mask)}
                >
                  {mask.label}
                </span>
              )}
              <div className="tag-actions">
                <button
                  onClick={() => onToggleVisibility(mask.id)}
                  title={mask.isVisible ? 'Hide' : 'Show'}
                >
                  {mask.isVisible ? 'Hide' : 'Show'}
                </button>
                <button
                  onClick={() => onDeleteMask(mask.id)}
                  title="Delete"
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

### Step 6: Create useMasks Hook
```typescript
// src/hooks/use-masks.ts
import { useState, useCallback } from 'react';
import { MaskData } from '../types/mask';
import { getColorForIndex } from '../utils/mask-renderer';
import { encodeMaskToRLE } from '../services/mask-encoder';

export function useMasks() {
  const [masks, setMasks] = useState<MaskData[]>([]);
  const [hoveredMaskId, setHoveredMaskId] = useState<string | null>(null);

  const addMask = useCallback((rawMask: Uint8Array, label: string, width: number, height: number) => {
    const id = `mask-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const rle = encodeMaskToRLE(rawMask, width, height);
    const bbox = calculateBbox(rawMask, width, height);
    const area = rawMask.reduce((sum, v) => sum + v, 0);

    const newMask: MaskData = {
      id,
      rle,
      label,
      bbox,
      area,
      color: getColorForIndex(masks.length),
      isVisible: true,
    };

    setMasks(prev => [...prev, newMask]);
    return newMask;
  }, [masks.length]);

  const updateMaskLabel = useCallback((maskId: string, newLabel: string) => {
    setMasks(prev =>
      prev.map(m => m.id === maskId ? { ...m, label: newLabel } : m)
    );
  }, []);

  const toggleMaskVisibility = useCallback((maskId: string) => {
    setMasks(prev =>
      prev.map(m => m.id === maskId ? { ...m, isVisible: !m.isVisible } : m)
    );
  }, []);

  const deleteMask = useCallback((maskId: string) => {
    setMasks(prev => prev.filter(m => m.id !== maskId));
  }, []);

  const loadMasks = useCallback((loadedMasks: MaskData[]) => {
    setMasks(loadedMasks);
  }, []);

  const clearMasks = useCallback(() => {
    setMasks([]);
  }, []);

  return {
    masks,
    hoveredMaskId,
    setHoveredMaskId,
    addMask,
    updateMaskLabel,
    toggleMaskVisibility,
    deleteMask,
    loadMasks,
    clearMasks,
  };
}

function calculateBbox(
  mask: Uint8Array,
  width: number,
  height: number
): [number, number, number, number] {
  let minX = width, minY = height, maxX = 0, maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (mask[y * width + x] === 1) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  return [minX, minY, maxX - minX, maxY - minY];
}
```

## Files to Create

| File | Purpose | Lines Est. |
|------|---------|-----------|
| `src/components/mask-overlay/mask-overlay.tsx` | Canvas mask layer | 60 |
| `src/components/mask-overlay/index.ts` | Export barrel | 5 |
| `src/utils/mask-renderer.ts` | Mask drawing utilities | 90 |
| `src/components/tag-input/tag-input.tsx` | Tag input modal | 80 |
| `src/components/tag-input/index.ts` | Export barrel | 5 |
| `src/components/tag-labels/tag-labels.tsx` | Label positioning | 60 |
| `src/components/tag-labels/index.ts` | Export barrel | 5 |
| `src/components/tag-panel/tag-panel.tsx` | Sidebar tag list | 100 |
| `src/components/tag-panel/index.ts` | Export barrel | 5 |
| `src/hooks/use-masks.ts` | Mask state management | 90 |

## Success Criteria

- [ ] Masks render as semi-transparent colored overlays
- [ ] Hover highlights mask with increased opacity
- [ ] Tag input modal appears after mask selection
- [ ] Tags display at mask centroid
- [ ] Tag panel shows all masks with actions
- [ ] Edit/delete/visibility toggle works
- [ ] 60fps rendering with 20+ masks

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Canvas performance | Medium | Use single overlay canvas |
| Label overlap | Low | Offset overlapping labels |
| Z-index conflicts | Low | Proper layer ordering |

## Next Phase

[Phase 05: Persistence & Export](./phase-05-persistence-export.md)
