# Phase 7: App Layout & Polish

**File**: `/Users/phucvuong/Desktop/gocdecor/src/App.tsx`

## 7.1 Layout Issues to Fix

1. **Fixed footer overlaps content** → Use flex layout with min-height
2. **Gray background** → Soft gradient background
3. **No visual hierarchy** → Gradient accents, better spacing
4. **No loading states** → Add subtle transitions

## 7.2 Implementation

```tsx
// App.tsx

import { useCallback } from "react";
import { useImageTags } from "./hooks/useImageTags";
import { ImageUploader } from "./components/ImageUploader";
import { TaggableImage } from "./components/TaggableImage";
import { TagForm } from "./components/TagForm";
import { Toolbar } from "./components/Toolbar";
import { exportAsJson, importFromJson } from "./utils/export";

function App() {
  const {
    image,
    tags,
    pendingTag,
    editingId,
    setNewImage,
    startAddTag,
    confirmTag,
    cancelPendingTag,
    startEditTag,
    updateTag,
    cancelEditTag,
    deleteTag,
    clearAll,
    importData,
  } = useImageTags();

  const handleExport = useCallback(() => {
    exportAsJson(image, tags);
  }, [image, tags]);

  const handleImport = useCallback(async (file: File) => {
    try {
      const data = await importFromJson(file);
      importData(data.image, data.tags);
    } catch (error) {
      alert(`Import failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }, [importData]);

  const handleNewImage = useCallback(() => {
    if (tags.length > 0 && !window.confirm("This will clear existing tags. Continue?")) {
      return;
    }
    document.getElementById("image-file-input")?.click();
  }, [tags.length]);

  const editingTag = editingId ? tags.find((t) => t.id === editingId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-soft">
      {/* Sticky header */}
      <Toolbar
        onExport={handleExport}
        onImport={handleImport}
        onClear={clearAll}
        onNewImage={handleNewImage}
        hasData={!!image || tags.length > 0}
        tagCount={tags.length}
      />

      {/* Main content - grows to fill space */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6 md:py-8">
        {!image ? (
          // Empty state with uploader
          <div className="motion-safe:animate-fade-in">
            <div className="max-w-xl mx-auto mt-8 md:mt-16">
              <ImageUploader onImageSelect={setNewImage} />
              <p className="text-center text-slate-500 mt-6">
                Upload an image to start tagging products
              </p>
            </div>

            {/* Feature hints */}
            <div className="max-w-2xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FeatureCard
                icon="📍"
                title="Tag Products"
                description="Click anywhere to add product markers"
              />
              <FeatureCard
                icon="📱"
                title="Mobile Friendly"
                description="Pinch to zoom, tap to tag"
              />
              <FeatureCard
                icon="💾"
                title="Export Data"
                description="Save tags as JSON for later use"
              />
            </div>
          </div>
        ) : (
          // Image tagging view
          <div className="motion-safe:animate-fade-in">
            <p className="text-sm text-slate-500 mb-4">
              Click on the image to add a product tag
            </p>

            <div className="relative">
              <TaggableImage
                src={image}
                tags={tags}
                onAddTag={startAddTag}
                onEditTag={startEditTag}
                onDeleteTag={deleteTag}
              />

              {/* New tag form */}
              {pendingTag && (
                <TagForm
                  position={pendingTag}
                  onSubmit={confirmTag}
                  onCancel={cancelPendingTag}
                />
              )}

              {/* Edit tag form */}
              {editingTag && (
                <TagForm
                  initialValue={editingTag.label}
                  position={{ x: editingTag.x, y: editingTag.y }}
                  onSubmit={(label) => updateTag(editingTag.id, label)}
                  onCancel={cancelEditTag}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer - no longer fixed */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-slate-200 py-3 text-center text-xs text-slate-400">
        Goc Decor - Image Tagging Tool
      </footer>
    </div>
  );
}

// Feature card component
function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center border border-white/50 shadow-sm">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-medium text-slate-700">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
  );
}

export default App;
```

## 7.3 Key Changes

| Before | After |
|--------|-------|
| `min-h-screen bg-gray-100` | `min-h-screen flex flex-col bg-gradient-soft` |
| `fixed bottom-0` footer | Footer in flex flow, never overlaps |
| No empty state guidance | Feature hint cards |
| No animations | `animate-fade-in` on content transitions |
| Plain white footer | Glassmorphism footer |
| `max-w-6xl` without padding | Responsive padding `px-4 py-6 md:py-8` |

## 7.4 Flexbox Layout Structure

```
┌─────────────────────────────────┐
│ Toolbar (sticky top)            │ ← position: sticky
├─────────────────────────────────┤
│                                 │
│ Main Content                    │ ← flex: 1 (grows)
│ (ImageUploader or TaggableImage)│
│                                 │
├─────────────────────────────────┤
│ Footer                          │ ← natural flow, never overlaps
└─────────────────────────────────┘
```

## 7.5 Verification

- [ ] Footer never overlaps main content
- [ ] Soft gradient background visible
- [ ] Feature cards show when no image
- [ ] Fade-in animation on content changes
- [ ] Responsive padding on all screen sizes
- [ ] Toolbar remains sticky on scroll
- [ ] Works on 320px viewport width
