# Phase 02: Core Features

## Context
- **Parent**: [plan.md](./plan.md)
- **Dependencies**: Phase 01 completed
- **Docs**: docs/code-standards.md

## Overview
- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Complexity**: Medium
- **Estimated Time**: 4 hours

## Key Insights

- Use percentage-based positioning (0-100%) for responsive markers
- Absolute positioning within relative container for marker placement
- CSS tooltips for performance (no JS libraries needed)

## Requirements

1. Image upload via drag-drop and file picker
2. Click on image to place marker
3. Popup form to enter product name
4. Marker displays with hover tooltip
5. Edit marker label on click
6. Delete marker with button

## Architecture

```
components/
├── ImageUploader.tsx     # Handles file selection
├── TaggableImage.tsx     # Image + markers container
├── Marker.tsx            # Individual marker with tooltip
└── TagForm.tsx           # Popup form for tag input

hooks/
└── useImageTags.ts       # State management for tags
```

## Implementation Steps

### Step 1: ImageUploader Component

```tsx
// src/components/ImageUploader.tsx
interface Props {
  onImageSelect: (src: string) => void;
}

export function ImageUploader({ onImageSelect }: Props) {
  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => document.getElementById('file-input')?.click()}
      className="border-2 border-dashed p-8 text-center cursor-pointer"
    >
      <input
        id="file-input"
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      <p>Drop image here or click to upload</p>
    </div>
  );
}
```

### Step 2: TaggableImage Component

```tsx
// src/components/TaggableImage.tsx
interface Props {
  src: string;
  tags: ImageTag[];
  onAddTag: (x: number, y: number) => void;
  onEditTag: (id: string) => void;
  onDeleteTag: (id: string) => void;
}

export function TaggableImage({ src, tags, onAddTag, onEditTag, onDeleteTag }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    if (e.target !== containerRef.current?.querySelector('img')) return;
    const rect = containerRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    onAddTag(x, y);
  };

  return (
    <div ref={containerRef} className="relative inline-block" onClick={handleClick}>
      <img src={src} alt="Taggable" className="max-w-full" />
      {tags.map((tag) => (
        <Marker
          key={tag.id}
          tag={tag}
          onEdit={() => onEditTag(tag.id)}
          onDelete={() => onDeleteTag(tag.id)}
        />
      ))}
    </div>
  );
}
```

### Step 3: Marker Component

```tsx
// src/components/Marker.tsx
interface Props {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
}

export function Marker({ tag, onEdit, onDelete }: Props) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="absolute w-6 h-6 -ml-3 -mt-3 cursor-pointer group"
      style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={(e) => { e.stopPropagation(); onEdit(); }}
    >
      {/* Marker dot */}
      <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-sm rounded whitespace-nowrap">
          {tag.label}
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="ml-2 text-red-400 hover:text-red-300"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
```

### Step 4: TagForm Component

```tsx
// src/components/TagForm.tsx
interface Props {
  initialValue?: string;
  position: { x: number; y: number };
  onSubmit: (label: string) => void;
  onCancel: () => void;
}

export function TagForm({ initialValue = '', position, onSubmit, onCancel }: Props) {
  const [label, setLabel] = useState(initialValue);

  return (
    <div
      className="absolute bg-white p-3 rounded shadow-lg border z-50"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
    >
      <input
        autoFocus
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && label.trim()) onSubmit(label.trim());
          if (e.key === 'Escape') onCancel();
        }}
        placeholder="Enter product name"
        className="border px-2 py-1 rounded"
      />
      <div className="flex gap-2 mt-2">
        <button onClick={() => label.trim() && onSubmit(label.trim())} className="px-3 py-1 bg-blue-500 text-white rounded">
          Save
        </button>
        <button onClick={onCancel} className="px-3 py-1 bg-gray-200 rounded">
          Cancel
        </button>
      </div>
    </div>
  );
}
```

### Step 5: useImageTags Hook

```tsx
// src/hooks/useImageTags.ts
export function useImageTags() {
  const [tags, setTags] = useState<ImageTag[]>([]);
  const [pendingTag, setPendingTag] = useState<{ x: number; y: number } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const addTag = (x: number, y: number) => setPendingTag({ x, y });

  const confirmTag = (label: string) => {
    if (pendingTag) {
      setTags([...tags, {
        id: crypto.randomUUID(),
        x: pendingTag.x,
        y: pendingTag.y,
        label,
        createdAt: Date.now(),
      }]);
      setPendingTag(null);
    }
  };

  const updateTag = (id: string, label: string) => {
    setTags(tags.map(t => t.id === id ? { ...t, label } : t));
    setEditingId(null);
  };

  const deleteTag = (id: string) => setTags(tags.filter(t => t.id !== id));

  return { tags, setTags, pendingTag, setPendingTag, editingId, setEditingId, addTag, confirmTag, updateTag, deleteTag };
}
```

## Files to Create

| File | Lines | Purpose |
|------|-------|---------|
| `src/components/ImageUploader.tsx` | ~30 | File upload with drag-drop |
| `src/components/TaggableImage.tsx` | ~35 | Image container with click handling |
| `src/components/Marker.tsx` | ~40 | Marker with tooltip |
| `src/components/TagForm.tsx` | ~35 | Tag input form |
| `src/hooks/useImageTags.ts` | ~40 | Tag state management |

## Success Criteria

- [ ] Can upload image via drag-drop
- [ ] Can upload image via file picker
- [ ] Clicking image shows tag form
- [ ] Saving form creates marker at click position
- [ ] Hovering marker shows product name
- [ ] Clicking marker allows editing
- [ ] Can delete markers

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Click position inaccuracy | Use percentage-based positioning |
| Tooltip clipping at edges | Add boundary detection |
| Large images performance | Limit image size on upload |

## Next Phase
[Phase 03: Persistence & Export](./phase-03-persistence-export.md)
