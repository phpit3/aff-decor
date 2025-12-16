# Phase 03: SAM Integration

## Context
- Parent: [plan.md](./plan.md)
- Dependencies: Phase 01 (types), Phase 02 (image loading)
- Docs: docs/code-standards.md, research/researcher-251215-sam-integration.md

## Overview
- Date: 2025-12-15
- Priority: High
- Status: Pending
- Complexity: Complex

## Key Insights

From research:
- SlimSAM (5.5M params) via Transformers.js is optimal for browser
- Model files ~22MB, cached after first download
- Encoding: ~1-2s (one-time per image)
- Decoding: ~50ms per click (interactive)
- Multi-mask output: 3 masks with quality scores

## Requirements

1. Model loading with download progress indicator
2. Image embedding computation (one-time per image)
3. Point-prompt decoding (per click)
4. Multi-mask output handling with selection UI
5. Error handling and fallbacks

## Architecture

```
+------------------+     +------------------+
|   useSAM Hook    | --> |  SAMService      |
|  (React state)   |     |  (inference)     |
+--------+---------+     +--------+---------+
         |                        |
         v                        v
+------------------+     +------------------+
|  Model Loader    |     |  Image Encoder   |
|  (progress bar)  |     |  (embedding)     |
+--------+---------+     +--------+---------+
         |                        |
         v                        v
+------------------+     +------------------+
|  Model Cache     |     |  Mask Decoder    |
|  (IndexedDB)     |     |  (per click)     |
+------------------+     +--------+---------+
                                  |
                                  v
                         +------------------+
                         |  Multi-Mask UI   |
                         |  (selection)     |
                         +------------------+
```

## Implementation Steps

### Step 1: Implement SAMService
```typescript
// src/services/sam-service.ts
import { pipeline, env, RawImage } from '@xenova/transformers';

env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL_ID = 'Xenova/slimsam-77-uniform';

export interface SAMMask {
  mask: Uint8Array;       // Binary mask (flattened)
  score: number;          // Quality score [0-1]
  width: number;
  height: number;
}

export class SAMService {
  private segmenter: any = null;
  private currentEmbedding: any = null;
  private currentImageUrl: string | null = null;

  async initialize(
    onProgress?: (progress: { status: string; progress: number }) => void
  ): Promise<void> {
    if (this.segmenter) return;

    this.segmenter = await pipeline(
      'image-segmentation',
      MODEL_ID,
      {
        progress_callback: onProgress,
        quantized: true,  // Use quantized model for smaller size
      }
    );
  }

  async computeEmbedding(imageUrl: string): Promise<void> {
    if (!this.segmenter) {
      throw new Error('SAM not initialized');
    }

    // Skip if same image
    if (this.currentImageUrl === imageUrl) return;

    // Load image for embedding
    const image = await RawImage.fromURL(imageUrl);

    // Compute embedding (stored internally)
    await this.segmenter.encode(image);

    this.currentImageUrl = imageUrl;
    this.currentEmbedding = true; // Embedding cached in pipeline
  }

  async segmentAtPoint(
    x: number,
    y: number,
    label: 1 | 0 = 1  // 1=include, 0=exclude
  ): Promise<SAMMask[]> {
    if (!this.segmenter || !this.currentEmbedding) {
      throw new Error('Image not encoded');
    }

    const result = await this.segmenter.decode({
      point_coords: [[x, y]],
      point_labels: [label],
    });

    // Transformers.js returns multiple masks
    return result.map((r: any) => ({
      mask: r.mask.data,
      score: r.score,
      width: r.mask.width,
      height: r.mask.height,
    }));
  }

  async segmentWithMultiplePoints(
    points: Array<{ x: number; y: number; label: 1 | 0 }>
  ): Promise<SAMMask[]> {
    if (!this.segmenter || !this.currentEmbedding) {
      throw new Error('Image not encoded');
    }

    const result = await this.segmenter.decode({
      point_coords: points.map(p => [p.x, p.y]),
      point_labels: points.map(p => p.label),
    });

    return result.map((r: any) => ({
      mask: r.mask.data,
      score: r.score,
      width: r.mask.width,
      height: r.mask.height,
    }));
  }

  clearEmbedding(): void {
    this.currentEmbedding = null;
    this.currentImageUrl = null;
  }
}

export const samService = new SAMService();
```

### Step 2: Create useSAM Hook
```typescript
// src/hooks/use-sam.ts
import { useState, useCallback, useRef, useEffect } from 'react';
import { samService, SAMMask } from '../services/sam-service';

interface SAMProgress {
  status: string;
  progress: number;
}

interface UseSAMReturn {
  isModelLoading: boolean;
  isModelReady: boolean;
  isEncoding: boolean;
  isDecoding: boolean;
  loadProgress: SAMProgress | null;
  error: Error | null;
  initialize: () => Promise<void>;
  encodeImage: (imageUrl: string) => Promise<void>;
  segmentAtPoint: (x: number, y: number) => Promise<SAMMask[]>;
  clearSession: () => void;
}

export function useSAM(): UseSAMReturn {
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const [isEncoding, setIsEncoding] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);
  const [loadProgress, setLoadProgress] = useState<SAMProgress | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const initialize = useCallback(async () => {
    if (isModelReady || isModelLoading) return;

    setIsModelLoading(true);
    setError(null);

    try {
      await samService.initialize((progress) => {
        setLoadProgress({
          status: progress.status,
          progress: progress.progress || 0,
        });
      });
      setIsModelReady(true);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load SAM'));
    } finally {
      setIsModelLoading(false);
    }
  }, [isModelReady, isModelLoading]);

  const encodeImage = useCallback(async (imageUrl: string) => {
    setIsEncoding(true);
    setError(null);

    try {
      await samService.computeEmbedding(imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to encode image'));
    } finally {
      setIsEncoding(false);
    }
  }, []);

  const segmentAtPoint = useCallback(async (x: number, y: number): Promise<SAMMask[]> => {
    setIsDecoding(true);
    setError(null);

    try {
      const masks = await samService.segmentAtPoint(x, y);
      return masks;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Segmentation failed'));
      return [];
    } finally {
      setIsDecoding(false);
    }
  }, []);

  const clearSession = useCallback(() => {
    samService.clearEmbedding();
  }, []);

  return {
    isModelLoading,
    isModelReady,
    isEncoding,
    isDecoding,
    loadProgress,
    error,
    initialize,
    encodeImage,
    segmentAtPoint,
    clearSession,
  };
}
```

### Step 3: Create Model Loading UI
```typescript
// src/components/sam-loader/sam-loader.tsx
interface SAMLoaderProps {
  progress: { status: string; progress: number } | null;
  isLoading: boolean;
  isReady: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function SAMLoader({ progress, isLoading, isReady, error, onRetry }: SAMLoaderProps) {
  if (isReady) {
    return <div className="sam-status ready">AI Model Ready</div>;
  }

  if (error) {
    return (
      <div className="sam-status error">
        <span>Failed to load AI model</span>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }

  if (isLoading && progress) {
    const percent = Math.round(progress.progress * 100);
    return (
      <div className="sam-loader">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <span>{progress.status}: {percent}%</span>
      </div>
    );
  }

  return null;
}
```

### Step 4: Create Multi-Mask Selection UI
```typescript
// src/components/mask-selector/mask-selector.tsx
interface MaskSelectorProps {
  masks: SAMMask[];
  onSelect: (index: number) => void;
  onCancel: () => void;
}

export function MaskSelector({ masks, onSelect, onCancel }: MaskSelectorProps) {
  // Sort by score descending
  const sorted = [...masks].sort((a, b) => b.score - a.score);

  return (
    <div className="mask-selector">
      <h4>Select segmentation (sorted by quality)</h4>
      <div className="mask-options">
        {sorted.map((mask, idx) => (
          <button
            key={idx}
            className="mask-option"
            onClick={() => onSelect(masks.indexOf(mask))}
          >
            <MaskPreview mask={mask} size={100} />
            <span>Score: {(mask.score * 100).toFixed(1)}%</span>
          </button>
        ))}
      </div>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}
```

### Step 5: Integrate SAM into Main App
```typescript
// src/App.tsx - SAM integration section
function App() {
  const { image, loadImage } = useImageLoader();
  const sam = useSAM();
  const [pendingMasks, setPendingMasks] = useState<SAMMask[]>([]);

  // Initialize SAM on mount
  useEffect(() => {
    sam.initialize();
  }, []);

  // Encode image when loaded
  useEffect(() => {
    if (image && sam.isModelReady) {
      sam.encodeImage(image.samUrl);
    }
  }, [image, sam.isModelReady]);

  // Handle canvas click
  const handleCanvasClick = async (point: { samX: number; samY: number }) => {
    if (!sam.isModelReady || sam.isEncoding) return;

    const masks = await sam.segmentAtPoint(point.samX, point.samY);
    if (masks.length > 0) {
      setPendingMasks(masks);
    }
  };

  // Handle mask selection
  const handleMaskSelect = (index: number) => {
    const selectedMask = pendingMasks[index];
    // Pass to Phase 04 tagging flow
    setPendingMasks([]);
  };

  // ... render
}
```

## Files to Create

| File | Purpose | Lines Est. |
|------|---------|-----------|
| `src/services/sam-service.ts` | SAM inference service | 120 |
| `src/hooks/use-sam.ts` | React hook for SAM | 100 |
| `src/components/sam-loader/sam-loader.tsx` | Loading progress UI | 60 |
| `src/components/sam-loader/index.ts` | Export barrel | 5 |
| `src/components/mask-selector/mask-selector.tsx` | Multi-mask UI | 70 |
| `src/components/mask-selector/mask-preview.tsx` | Mask thumbnail | 50 |
| `src/components/mask-selector/index.ts` | Export barrel | 5 |

## Success Criteria

- [ ] Model downloads with progress indicator
- [ ] Model cached in browser (no re-download on refresh)
- [ ] Image encoding completes in <3s for 1024px images
- [ ] Point decoding completes in <500ms
- [ ] Multi-mask options displayed for selection
- [ ] Graceful error handling (network, memory)

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Slow first load (~22MB) | High | Progress bar, cache aggressively |
| Memory on large images | High | Resize before encoding |
| WebGPU not available | Medium | Fallback to WASM automatically |
| Model API changes | Low | Pin Transformers.js version |

## Performance Targets

| Operation | Target | Acceptable |
|-----------|--------|------------|
| Model load (cached) | <1s | <3s |
| Model load (fresh) | <10s | <30s |
| Image encoding | <2s | <5s |
| Point decoding | <100ms | <500ms |

## Next Phase

[Phase 04: Mask Display & Tagging](./phase-04-mask-display-tagging.md)
