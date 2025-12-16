# Phase 05: Persistence & Export

## Context
- Parent: [plan.md](./plan.md)
- Dependencies: Phase 04 (mask data structures)
- Docs: docs/code-standards.md, research/researcher-251215-mask-storage-display.md

## Overview
- Date: 2025-12-15
- Priority: High
- Status: Pending
- Complexity: Medium

## Key Insights

From research:
- RLE encoding reduces mask size 40-60%
- lz-string compression adds 50-70% reduction (cumulative ~85% savings)
- localStorage limit: 5MB (use compression)
- COCO format is industry standard for interoperability

## Requirements

1. RLE encoding for mask binary data
2. lz-string compression for localStorage
3. Auto-save on mask changes
4. COCO JSON export format
5. Import from COCO JSON
6. Clear/reset functionality

## Architecture

```
+------------------+     +------------------+
|  MaskEncoder     | --> |  Compressor      |
|  (RLE encode)    |     |  (lz-string)     |
+--------+---------+     +--------+---------+
         |                        |
         v                        v
+------------------+     +------------------+
|  StorageService  | --> |  localStorage    |
|  (CRUD ops)      |     |  (5MB limit)     |
+--------+---------+     +------------------+
         |
         v
+------------------+     +------------------+
|  ExportService   | --> |  COCO JSON       |
|  (format conv)   |     |  (download)      |
+--------+---------+     +------------------+
         |
         v
+------------------+
|  ImportService   |
|  (file parse)    |
+------------------+
```

## Implementation Steps

### Step 1: Create RLE Encoder
```typescript
// src/services/mask-encoder.ts
import LZString from 'lz-string';

/**
 * Run-Length Encode a binary mask
 * Input: Uint8Array of 0s and 1s
 * Output: Array of run lengths (COCO format)
 */
export function binaryToRLE(mask: Uint8Array): number[] {
  const rle: number[] = [];
  let currentValue = 0;  // COCO RLE starts with 0s count
  let count = 0;

  for (let i = 0; i < mask.length; i++) {
    const value = mask[i] > 0 ? 1 : 0;

    if (value === currentValue) {
      count++;
    } else {
      rle.push(count);
      currentValue = value;
      count = 1;
    }
  }
  rle.push(count);

  return rle;
}

/**
 * Decode RLE back to binary mask
 */
export function rleToBinary(rle: number[], size: number): Uint8Array {
  const mask = new Uint8Array(size);
  let idx = 0;
  let currentValue = 0;

  for (const count of rle) {
    for (let i = 0; i < count && idx < size; i++) {
      mask[idx++] = currentValue;
    }
    currentValue = 1 - currentValue;
  }

  return mask;
}

/**
 * Encode mask to compressed string for storage
 */
export function encodeMaskToRLE(
  mask: Uint8Array,
  width: number,
  height: number
): string {
  const rle = binaryToRLE(mask);
  const data = JSON.stringify({ rle, size: [width, height] });
  return LZString.compressToUTF16(data);
}

/**
 * Decode compressed RLE string back to mask
 */
export function decodeMaskFromRLE(
  encoded: string
): { mask: Uint8Array; width: number; height: number } {
  const data = JSON.parse(LZString.decompressFromUTF16(encoded)!);
  const mask = rleToBinary(data.rle, data.size[0] * data.size[1]);
  return { mask, width: data.size[0], height: data.size[1] };
}
```

### Step 2: Create Storage Service
```typescript
// src/services/storage.ts
import LZString from 'lz-string';
import { ImageAnnotation, MaskData } from '../types/annotation';

const STORAGE_KEY = 'gocdecor_annotations';
const STORAGE_VERSION = '1.0';

interface StorageData {
  version: string;
  annotations: Record<string, ImageAnnotation>;  // keyed by image ID
  lastModified: number;
}

export class StorageService {
  private getStorageData(): StorageData {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        version: STORAGE_VERSION,
        annotations: {},
        lastModified: Date.now(),
      };
    }

    try {
      const decompressed = LZString.decompressFromUTF16(raw);
      return JSON.parse(decompressed || '{}');
    } catch {
      console.warn('Failed to parse storage, resetting');
      return {
        version: STORAGE_VERSION,
        annotations: {},
        lastModified: Date.now(),
      };
    }
  }

  private saveStorageData(data: StorageData): void {
    data.lastModified = Date.now();
    const compressed = LZString.compressToUTF16(JSON.stringify(data));

    try {
      localStorage.setItem(STORAGE_KEY, compressed);
    } catch (e) {
      if (e instanceof DOMException && e.name === 'QuotaExceededError') {
        throw new Error('Storage limit exceeded. Please export and clear some data.');
      }
      throw e;
    }
  }

  saveAnnotation(annotation: ImageAnnotation): void {
    const data = this.getStorageData();
    data.annotations[annotation.image.id] = annotation;
    this.saveStorageData(data);
  }

  getAnnotation(imageId: string): ImageAnnotation | null {
    const data = this.getStorageData();
    return data.annotations[imageId] || null;
  }

  deleteAnnotation(imageId: string): void {
    const data = this.getStorageData();
    delete data.annotations[imageId];
    this.saveStorageData(data);
  }

  getAllAnnotations(): ImageAnnotation[] {
    const data = this.getStorageData();
    return Object.values(data.annotations);
  }

  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  getStorageStats(): { used: number; available: number } {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const used = new Blob([raw]).size;
    return {
      used,
      available: 5 * 1024 * 1024 - used,  // Approximate 5MB limit
    };
  }
}

export const storageService = new StorageService();
```

### Step 3: Create COCO Export Service
```typescript
// src/services/export-service.ts
import { ImageAnnotation, MaskData } from '../types/annotation';
import { decodeMaskFromRLE, binaryToRLE } from './mask-encoder';

interface COCOAnnotation {
  id: number;
  image_id: number;
  category_id: number;
  segmentation: {
    size: [number, number];
    counts: number[];
  };
  area: number;
  bbox: [number, number, number, number];
  iscrowd: 0;
}

interface COCOImage {
  id: number;
  file_name: string;
  width: number;
  height: number;
}

interface COCOCategory {
  id: number;
  name: string;
  supercategory: string;
}

interface COCODataset {
  info: {
    description: string;
    version: string;
    year: number;
    date_created: string;
  };
  images: COCOImage[];
  annotations: COCOAnnotation[];
  categories: COCOCategory[];
}

export class ExportService {
  exportToCOCO(annotations: ImageAnnotation[]): COCODataset {
    const categories = new Map<string, number>();
    const cocoAnnotations: COCOAnnotation[] = [];
    const cocoImages: COCOImage[] = [];

    let annotationId = 1;
    let categoryId = 1;

    annotations.forEach((ann, imageIdx) => {
      const imageId = imageIdx + 1;

      cocoImages.push({
        id: imageId,
        file_name: ann.image.filename,
        width: ann.image.width,
        height: ann.image.height,
      });

      ann.masks.forEach(mask => {
        // Get or create category
        if (!categories.has(mask.label)) {
          categories.set(mask.label, categoryId++);
        }

        // Decode mask and convert to COCO RLE
        const { mask: binaryMask, width, height } = decodeMaskFromRLE(mask.rle);
        const rle = binaryToRLE(binaryMask);

        cocoAnnotations.push({
          id: annotationId++,
          image_id: imageId,
          category_id: categories.get(mask.label)!,
          segmentation: {
            size: [width, height],
            counts: rle,
          },
          area: mask.area,
          bbox: mask.bbox,
          iscrowd: 0,
        });
      });
    });

    // Build categories array
    const cocoCategories: COCOCategory[] = Array.from(categories.entries()).map(
      ([name, id]) => ({
        id,
        name,
        supercategory: 'object',
      })
    );

    return {
      info: {
        description: 'Exported from Goc Decor Image Tagger',
        version: '1.0',
        year: new Date().getFullYear(),
        date_created: new Date().toISOString(),
      },
      images: cocoImages,
      annotations: cocoAnnotations,
      categories: cocoCategories,
    };
  }

  downloadJSON(data: object, filename: string): void {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}

export const exportService = new ExportService();
```

### Step 4: Create Import Service
```typescript
// src/services/import-service.ts
import { ImageAnnotation, MaskData } from '../types/annotation';
import { encodeMaskToRLE, rleToBinary } from './mask-encoder';
import { getColorForIndex } from '../utils/mask-renderer';

interface COCODataset {
  images: Array<{ id: number; file_name: string; width: number; height: number }>;
  annotations: Array<{
    id: number;
    image_id: number;
    category_id: number;
    segmentation: { size: [number, number]; counts: number[] };
    area: number;
    bbox: [number, number, number, number];
  }>;
  categories: Array<{ id: number; name: string }>;
}

export class ImportService {
  async importFromCOCO(file: File): Promise<ImageAnnotation[]> {
    const text = await file.text();
    const coco: COCODataset = JSON.parse(text);

    // Build category lookup
    const categoryMap = new Map(coco.categories.map(c => [c.id, c.name]));

    // Group annotations by image
    const annotationsByImage = new Map<number, typeof coco.annotations>();
    coco.annotations.forEach(ann => {
      const existing = annotationsByImage.get(ann.image_id) || [];
      existing.push(ann);
      annotationsByImage.set(ann.image_id, existing);
    });

    // Convert to ImageAnnotation format
    return coco.images.map(img => {
      const imgAnnotations = annotationsByImage.get(img.id) || [];

      const masks: MaskData[] = imgAnnotations.map((ann, idx) => {
        // Convert COCO RLE to our format
        const [width, height] = ann.segmentation.size;
        const binaryMask = rleToBinary(ann.segmentation.counts, width * height);
        const rle = encodeMaskToRLE(binaryMask, width, height);

        return {
          id: `imported-${ann.id}`,
          rle,
          label: categoryMap.get(ann.category_id) || 'unknown',
          bbox: ann.bbox,
          area: ann.area,
          color: getColorForIndex(idx),
          isVisible: true,
        };
      });

      return {
        version: '1.0' as const,
        image: {
          id: `img-${img.id}`,
          filename: img.file_name,
          width: img.width,
          height: img.height,
        },
        masks,
        metadata: {
          createdAt: Date.now(),
          modifiedAt: Date.now(),
          modelVersion: 'imported',
        },
      };
    });
  }

  async parseFile(file: File): Promise<ImageAnnotation[]> {
    const filename = file.name.toLowerCase();

    if (filename.endsWith('.json')) {
      return this.importFromCOCO(file);
    }

    throw new Error('Unsupported file format. Please use COCO JSON.');
  }
}

export const importService = new ImportService();
```

### Step 5: Create useStorage Hook
```typescript
// src/hooks/use-storage.ts
import { useState, useCallback, useEffect } from 'react';
import { ImageAnnotation, MaskData } from '../types/annotation';
import { storageService } from '../services/storage';

interface UseStorageReturn {
  isSaving: boolean;
  lastSaved: Date | null;
  error: Error | null;
  storageStats: { used: number; available: number };
  saveAnnotation: (annotation: ImageAnnotation) => void;
  loadAnnotation: (imageId: string) => ImageAnnotation | null;
  deleteAnnotation: (imageId: string) => void;
  clearAll: () => void;
}

export function useStorage(): UseStorageReturn {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [storageStats, setStorageStats] = useState({ used: 0, available: 5 * 1024 * 1024 });

  // Update stats on mount
  useEffect(() => {
    setStorageStats(storageService.getStorageStats());
  }, []);

  const saveAnnotation = useCallback((annotation: ImageAnnotation) => {
    setIsSaving(true);
    setError(null);

    try {
      storageService.saveAnnotation(annotation);
      setLastSaved(new Date());
      setStorageStats(storageService.getStorageStats());
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Save failed'));
    } finally {
      setIsSaving(false);
    }
  }, []);

  const loadAnnotation = useCallback((imageId: string): ImageAnnotation | null => {
    try {
      return storageService.getAnnotation(imageId);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Load failed'));
      return null;
    }
  }, []);

  const deleteAnnotation = useCallback((imageId: string) => {
    try {
      storageService.deleteAnnotation(imageId);
      setStorageStats(storageService.getStorageStats());
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Delete failed'));
    }
  }, []);

  const clearAll = useCallback(() => {
    if (confirm('Clear all saved annotations? This cannot be undone.')) {
      storageService.clearAll();
      setStorageStats(storageService.getStorageStats());
      setLastSaved(null);
    }
  }, []);

  return {
    isSaving,
    lastSaved,
    error,
    storageStats,
    saveAnnotation,
    loadAnnotation,
    deleteAnnotation,
    clearAll,
  };
}
```

### Step 6: Create Export/Import UI
```typescript
// src/components/data-panel/data-panel.tsx
interface DataPanelProps {
  currentAnnotation: ImageAnnotation | null;
  onImport: (annotations: ImageAnnotation[]) => void;
  storageStats: { used: number; available: number };
  lastSaved: Date | null;
  onClearAll: () => void;
}

export function DataPanel({
  currentAnnotation,
  onImport,
  storageStats,
  lastSaved,
  onClearAll,
}: DataPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    if (!currentAnnotation) return;

    const coco = exportService.exportToCOCO([currentAnnotation]);
    const filename = `${currentAnnotation.image.filename.replace(/\.[^.]+$/, '')}_annotations.json`;
    exportService.downloadJSON(coco, filename);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const annotations = await importService.parseFile(file);
      onImport(annotations);
    } catch (err) {
      alert(`Import failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }

    e.target.value = '';
  };

  const usedPercent = (storageStats.used / (storageStats.used + storageStats.available)) * 100;

  return (
    <div className="data-panel">
      <h3>Data</h3>

      <div className="storage-info">
        <div className="storage-bar">
          <div className="storage-used" style={{ width: `${usedPercent}%` }} />
        </div>
        <span>{formatBytes(storageStats.used)} / {formatBytes(storageStats.used + storageStats.available)}</span>
        {lastSaved && <span>Last saved: {lastSaved.toLocaleTimeString()}</span>}
      </div>

      <div className="data-actions">
        <button onClick={handleExport} disabled={!currentAnnotation?.masks.length}>
          Export COCO JSON
        </button>
        <button onClick={handleImportClick}>
          Import JSON
        </button>
        <button onClick={onClearAll} className="danger">
          Clear All
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
```

## Files to Create

| File | Purpose | Lines Est. |
|------|---------|-----------|
| `src/services/mask-encoder.ts` | RLE encoding/decoding | 80 |
| `src/services/storage.ts` | localStorage CRUD | 100 |
| `src/services/export-service.ts` | COCO export | 120 |
| `src/services/import-service.ts` | COCO import | 90 |
| `src/hooks/use-storage.ts` | Storage React hook | 70 |
| `src/components/data-panel/data-panel.tsx` | Export/import UI | 100 |
| `src/components/data-panel/index.ts` | Export barrel | 5 |

## Success Criteria

- [ ] Masks persist across page refresh
- [ ] Storage usage displayed accurately
- [ ] Export generates valid COCO JSON
- [ ] Import loads COCO JSON correctly
- [ ] Clear all removes data with confirmation
- [ ] Quota exceeded error handled gracefully
- [ ] 85%+ compression achieved vs raw data

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| localStorage quota | High | Show warning at 80%, prompt export |
| Corrupt data | Medium | Version check, fallback to empty |
| Import format errors | Medium | Validate structure before import |

## Performance Targets

| Operation | Target | Acceptable |
|-----------|--------|------------|
| Save annotation | <100ms | <500ms |
| Load annotation | <50ms | <200ms |
| Export 100 masks | <500ms | <2s |
| Import 100 masks | <1s | <3s |

## Post-MVP Improvements

1. **IndexedDB migration**: For datasets >5MB
2. **Image data URL storage**: Store images with annotations
3. **Multi-image projects**: Handle multiple images in one session
4. **Cloud sync**: Optional backend for cross-device access

## Completion

This is the final phase. After completion:
- Full application is functional
- All success criteria from plan.md should be met
- Ready for user testing and iteration
