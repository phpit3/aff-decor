# Phase 05: Persistence & Export

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: [Phase 04](./phase-04-tagging-system.md) completed
- **Related Docs**: [Annotation UX Research](./research/researcher-251215-annotation-ux-data.md)

## Overview

- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Estimated Complexity**: Medium

## Requirements

1. Auto-save annotations to localStorage
2. Load saved annotations on app start
3. Export annotations as JSON file
4. Import annotations from JSON file
5. Clear/reset functionality
6. Handle multiple images (session-based)

## Architecture

```
hooks/
├── useLocalStorage.ts        # Generic localStorage hook
├── useAnnotationPersistence.ts # Auto-save logic

utils/
├── export.ts                 # JSON export/import functions
├── storage.ts               # localStorage utilities

components/
├── ExportControls.tsx       # Export/import buttons
```

**Data Structure (localStorage)**:
```typescript
interface StoredData {
  version: string;  // Schema version for migrations
  images: {
    [imageId: string]: {
      imageName: string;
      imageUrl: string;  // Base64 or blob URL
      width: number;
      height: number;
      polygons: Polygon[];
      createdAt: string;
      updatedAt: string;
    }
  };
  currentImageId: string | null;
}
```

**Export JSON Format** (COCO-compatible simplified):
```json
{
  "version": "1.0",
  "exportedAt": "2025-12-15T12:00:00Z",
  "images": [{
    "id": "uuid",
    "name": "image.jpg",
    "width": 800,
    "height": 600
  }],
  "annotations": [{
    "id": "uuid",
    "imageId": "uuid",
    "tag": "furniture",
    "color": "#3B82F6",
    "points": [[100, 200], [150, 200], [150, 300], [100, 300]]
  }]
}
```

## Implementation Steps

1. **Create localStorage hook**
   ```typescript
   // src/hooks/useLocalStorage.ts
   const STORAGE_KEY = 'gocdecor-annotations';
   const STORAGE_VERSION = '1.0';

   function useLocalStorage<T>(key: string, initialValue: T) {
     const [storedValue, setStoredValue] = useState<T>(() => {
       try {
         const item = localStorage.getItem(key);
         return item ? JSON.parse(item) : initialValue;
       } catch (error) {
         console.error('Error reading localStorage:', error);
         return initialValue;
       }
     });

     const setValue = useCallback((value: T | ((val: T) => T)) => {
       try {
         const valueToStore = value instanceof Function ? value(storedValue) : value;
         setStoredValue(valueToStore);
         localStorage.setItem(key, JSON.stringify(valueToStore));
       } catch (error) {
         console.error('Error writing localStorage:', error);
       }
     }, [key, storedValue]);

     return [storedValue, setValue] as const;
   }
   ```

2. **Create auto-save hook**
   ```typescript
   // src/hooks/useAnnotationPersistence.ts
   function useAnnotationPersistence(state: AnnotationState, imageData: ImageData | null) {
     const [stored, setStored] = useLocalStorage<StoredData>(STORAGE_KEY, {
       version: STORAGE_VERSION,
       images: {},
       currentImageId: null
     });

     // Auto-save on state change (debounced)
     useEffect(() => {
       if (!imageData) return;

       const timeout = setTimeout(() => {
         setStored(prev => ({
           ...prev,
           currentImageId: imageData.id,
           images: {
             ...prev.images,
             [imageData.id]: {
               imageName: imageData.name,
               imageUrl: imageData.url,
               width: imageData.width,
               height: imageData.height,
               polygons: state.polygons,
               createdAt: prev.images[imageData.id]?.createdAt || new Date().toISOString(),
               updatedAt: new Date().toISOString()
             }
           }
         }));
       }, 500); // Debounce 500ms

       return () => clearTimeout(timeout);
     }, [state.polygons, imageData, setStored]);

     return { stored, setStored };
   }
   ```

3. **Create export utility**
   ```typescript
   // src/utils/export.ts
   interface ExportData {
     version: string;
     exportedAt: string;
     images: Array<{
       id: string;
       name: string;
       width: number;
       height: number;
     }>;
     annotations: Array<{
       id: string;
       imageId: string;
       tag: string;
       color: string;
       points: [number, number][];
     }>;
   }

   function exportAnnotations(stored: StoredData): ExportData {
     const images = Object.entries(stored.images).map(([id, data]) => ({
       id,
       name: data.imageName,
       width: data.width,
       height: data.height
     }));

     const annotations = Object.entries(stored.images).flatMap(([imageId, data]) =>
       data.polygons.map(polygon => ({
         id: polygon.id,
         imageId,
         tag: polygon.tag,
         color: polygon.color,
         points: polygon.points.map(p => [p.x, p.y] as [number, number])
       }))
     );

     return {
       version: '1.0',
       exportedAt: new Date().toISOString(),
       images,
       annotations
     };
   }

   function downloadJSON(data: ExportData, filename: string) {
     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
     const url = URL.createObjectURL(blob);
     const a = document.createElement('a');
     a.href = url;
     a.download = filename;
     a.click();
     URL.revokeObjectURL(url);
   }
   ```

4. **Create import utility**
   ```typescript
   // src/utils/export.ts (continued)
   function importAnnotations(file: File): Promise<ExportData> {
     return new Promise((resolve, reject) => {
       const reader = new FileReader();
       reader.onload = (e) => {
         try {
           const data = JSON.parse(e.target?.result as string);
           if (!validateExportData(data)) {
             throw new Error('Invalid annotation file format');
           }
           resolve(data);
         } catch (error) {
           reject(error);
         }
       };
       reader.onerror = reject;
       reader.readAsText(file);
     });
   }

   function validateExportData(data: unknown): data is ExportData {
     if (!data || typeof data !== 'object') return false;
     const d = data as ExportData;
     return (
       typeof d.version === 'string' &&
       Array.isArray(d.images) &&
       Array.isArray(d.annotations)
     );
   }
   ```

5. **Create ExportControls component**
   ```tsx
   // src/components/ExportControls.tsx
   interface ExportControlsProps {
     onExport: () => void;
     onImport: (file: File) => void;
     onClear: () => void;
     hasData: boolean;
   }

   function ExportControls({ onExport, onImport, onClear, hasData }: ExportControlsProps) {
     const fileInputRef = useRef<HTMLInputElement>(null);

     return (
       <div className="flex gap-2 p-2 bg-gray-50 border-t">
         <button
           onClick={onExport}
           disabled={!hasData}
           className="btn-primary text-sm"
         >
           Export JSON
         </button>
         <button
           onClick={() => fileInputRef.current?.click()}
           className="btn-secondary text-sm"
         >
           Import JSON
         </button>
         <input
           ref={fileInputRef}
           type="file"
           accept=".json"
           className="hidden"
           onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])}
         />
         <button
           onClick={onClear}
           disabled={!hasData}
           className="btn-danger text-sm ml-auto"
         >
           Clear All
         </button>
       </div>
     );
   }
   ```

6. **Integrate into App**
   ```tsx
   function App() {
     const { stored, setStored } = useAnnotationPersistence(state, imageData);

     const handleExport = () => {
       const data = exportAnnotations(stored);
       const filename = `annotations-${new Date().toISOString().split('T')[0]}.json`;
       downloadJSON(data, filename);
     };

     const handleImport = async (file: File) => {
       try {
         const data = await importAnnotations(file);
         // Merge or replace existing data
         // Show confirmation dialog
       } catch (error) {
         alert('Failed to import annotations: ' + (error as Error).message);
       }
     };

     const handleClear = () => {
       if (confirm('Clear all annotations? This cannot be undone.')) {
         setStored({ version: STORAGE_VERSION, images: {}, currentImageId: null });
         dispatch({ type: 'RESET' });
       }
     };

     // ...
   }
   ```

7. **Add load from storage on mount**
   ```typescript
   useEffect(() => {
     if (stored.currentImageId && stored.images[stored.currentImageId]) {
       const savedImage = stored.images[stored.currentImageId];
       setImageData({
         id: stored.currentImageId,
         url: savedImage.imageUrl,
         name: savedImage.imageName,
         width: savedImage.width,
         height: savedImage.height
       });
       dispatch({ type: 'LOAD_POLYGONS', polygons: savedImage.polygons });
     }
   }, []);
   ```

8. **Add storage status indicator**
   ```tsx
   function StorageIndicator({ lastSaved }: { lastSaved: string | null }) {
     return (
       <div className="text-xs text-gray-500">
         {lastSaved ? (
           <span>Last saved: {new Date(lastSaved).toLocaleTimeString()}</span>
         ) : (
           <span>Not saved</span>
         )}
       </div>
     );
   }
   ```

9. **Handle storage quota errors**
   ```typescript
   function saveToStorage(key: string, data: unknown) {
     try {
       localStorage.setItem(key, JSON.stringify(data));
     } catch (error) {
       if (error instanceof DOMException && error.name === 'QuotaExceededError') {
         alert('Storage full. Please export and clear old annotations.');
       }
       throw error;
     }
   }
   ```

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| src/hooks/useLocalStorage.ts | Create | Generic localStorage hook |
| src/hooks/useAnnotationPersistence.ts | Create | Auto-save logic |
| src/utils/export.ts | Create | Export/import functions |
| src/utils/storage.ts | Create | Storage utilities |
| src/components/ExportControls.tsx | Create | Export/import UI |
| src/components/StorageIndicator.tsx | Create | Save status display |
| src/hooks/useAnnotationState.ts | Modify | Add LOAD_POLYGONS, RESET |
| src/App.tsx | Modify | Integrate persistence |
| src/types/annotation.ts | Modify | Add storage types |

## Success Criteria

- [ ] Annotations auto-save to localStorage
- [ ] Annotations load on page refresh
- [ ] Export downloads JSON file
- [ ] Import loads JSON file correctly
- [ ] Invalid JSON shows error message
- [ ] Clear button removes all data
- [ ] Confirmation dialog before clear
- [ ] Storage status indicator shows last save time
- [ ] Quota exceeded error handled gracefully

## Post-Phase Verification

After all phases complete:
1. Full workflow test: upload -> draw -> tag -> refresh -> verify persistence
2. Export/import round-trip test
3. Cross-browser localStorage test
4. Large annotation set performance test

## Future Enhancements (Out of Scope)

- IndexedDB for larger datasets
- Cloud sync/backup
- Multiple image management UI
- COCO format export option
- Annotation versioning
