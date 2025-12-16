# Phase 03: Persistence & Export

## Context
- **Parent**: [plan.md](./plan.md)
- **Dependencies**: Phase 02 completed
- **Docs**: docs/code-standards.md

## Overview
- **Date**: 2025-12-15
- **Priority**: Medium
- **Status**: Pending
- **Complexity**: Simple
- **Estimated Time**: 2 hours

## Key Insights

- localStorage limit: 5MB (sufficient for tag data, not images)
- Store image as base64 OR separate blob URL handling
- Auto-save on tag changes with debounce
- JSON export for sharing/backup

## Requirements

1. Auto-save tags to localStorage on changes
2. Load saved data on app start
3. Export all tags as downloadable JSON
4. Import tags from JSON file
5. Clear all data option

## Architecture

```
utils/
└── storage.ts           # localStorage operations

hooks/
└── useLocalStorage.ts   # Sync state with localStorage
```

## Implementation Steps

### Step 1: Storage Utilities

```tsx
// src/utils/storage.ts
const STORAGE_KEY = 'gocdecor-image-tags';

export interface StoredData {
  image: string | null;
  tags: ImageTag[];
  updatedAt: number;
}

export function saveToStorage(data: StoredData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save:', e);
  }
}

export function loadFromStorage(): StoredData | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
```

### Step 2: Update useImageTags Hook

```tsx
// src/hooks/useImageTags.ts - Add persistence
import { saveToStorage, loadFromStorage } from '../utils/storage';

export function useImageTags() {
  const [image, setImage] = useState<string | null>(null);
  const [tags, setTags] = useState<ImageTag[]>([]);
  // ... other state

  // Load on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      setImage(saved.image);
      setTags(saved.tags);
    }
  }, []);

  // Auto-save on changes (debounced)
  useEffect(() => {
    const timeout = setTimeout(() => {
      saveToStorage({ image, tags, updatedAt: Date.now() });
    }, 500);
    return () => clearTimeout(timeout);
  }, [image, tags]);

  // ... rest of hook
}
```

### Step 3: Export Function

```tsx
// src/utils/export.ts
export function exportAsJson(data: { image: string | null; tags: ImageTag[] }): void {
  const exportData = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    image: data.image,
    tags: data.tags,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `image-tags-${Date.now()}.json`;
  a.click();

  URL.revokeObjectURL(url);
}
```

### Step 4: Import Function

```tsx
// src/utils/export.ts - Add import
export function importFromJson(file: File): Promise<{ image: string | null; tags: ImageTag[] }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (!data.tags || !Array.isArray(data.tags)) {
          throw new Error('Invalid format');
        }
        resolve({ image: data.image ?? null, tags: data.tags });
      } catch (err) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
```

### Step 5: Toolbar Component

```tsx
// src/components/Toolbar.tsx
interface Props {
  onExport: () => void;
  onImport: (file: File) => void;
  onClear: () => void;
  hasData: boolean;
}

export function Toolbar({ onExport, onImport, onClear, hasData }: Props) {
  return (
    <div className="flex gap-2 p-4 bg-gray-100">
      <button
        onClick={onExport}
        disabled={!hasData}
        className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
      >
        Export JSON
      </button>

      <label className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer">
        Import JSON
        <input
          type="file"
          accept=".json"
          hidden
          onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])}
        />
      </label>

      <button
        onClick={() => {
          if (confirm('Clear all data?')) onClear();
        }}
        disabled={!hasData}
        className="px-4 py-2 bg-red-500 text-white rounded disabled:opacity-50"
      >
        Clear All
      </button>
    </div>
  );
}
```

### Step 6: Update App.tsx

```tsx
// src/App.tsx
import { useImageTags } from './hooks/useImageTags';
import { ImageUploader } from './components/ImageUploader';
import { TaggableImage } from './components/TaggableImage';
import { TagForm } from './components/TagForm';
import { Toolbar } from './components/Toolbar';
import { exportAsJson, importFromJson } from './utils/export';
import { clearStorage } from './utils/storage';

function App() {
  const {
    image, setImage,
    tags, setTags,
    pendingTag, setPendingTag,
    editingId, setEditingId,
    addTag, confirmTag, updateTag, deleteTag,
  } = useImageTags();

  const handleExport = () => exportAsJson({ image, tags });

  const handleImport = async (file: File) => {
    try {
      const data = await importFromJson(file);
      setImage(data.image);
      setTags(data.tags);
    } catch (err) {
      alert('Failed to import: ' + (err as Error).message);
    }
  };

  const handleClear = () => {
    setImage(null);
    setTags([]);
    clearStorage();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toolbar
        onExport={handleExport}
        onImport={handleImport}
        onClear={handleClear}
        hasData={!!image || tags.length > 0}
      />

      <div className="p-4">
        {!image ? (
          <ImageUploader onImageSelect={setImage} />
        ) : (
          <TaggableImage
            src={image}
            tags={tags}
            onAddTag={addTag}
            onEditTag={setEditingId}
            onDeleteTag={deleteTag}
          />
        )}

        {pendingTag && (
          <TagForm
            position={pendingTag}
            onSubmit={confirmTag}
            onCancel={() => setPendingTag(null)}
          />
        )}

        {editingId && (
          <TagForm
            initialValue={tags.find(t => t.id === editingId)?.label}
            position={tags.find(t => t.id === editingId)!}
            onSubmit={(label) => updateTag(editingId, label)}
            onCancel={() => setEditingId(null)}
          />
        )}
      </div>
    </div>
  );
}
```

## Files to Create/Modify

| File | Action | Purpose |
|------|--------|---------|
| `src/utils/storage.ts` | Create | localStorage operations |
| `src/utils/export.ts` | Create | JSON export/import |
| `src/components/Toolbar.tsx` | Create | Export/import/clear buttons |
| `src/hooks/useImageTags.ts` | Modify | Add persistence |
| `src/App.tsx` | Modify | Wire everything together |

## Success Criteria

- [ ] Tags auto-save to localStorage
- [ ] Tags load on page refresh
- [ ] Export downloads valid JSON file
- [ ] Import restores tags from JSON
- [ ] Clear removes all data
- [ ] No errors in console

## Security Considerations

- Validate imported JSON structure
- Sanitize tag labels (no XSS via innerHTML)
- localStorage data is user-controlled only

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| localStorage full | Show error message, suggest export |
| Corrupted localStorage | Catch parse errors, allow fresh start |
| Large base64 images | Warn user, suggest smaller images |

## Next Steps

After completing all phases:
1. Test across browsers (Chrome, Firefox, Safari)
2. Add responsive design for mobile
3. Consider adding tag categories/colors (future enhancement)
