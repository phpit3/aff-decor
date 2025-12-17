import { useCallback } from "react";
import { Camera } from "lucide-react";
import { useImageTags } from "../hooks/useImageTags";
import { ImageUploader } from "../components/ImageUploader";
import { TaggableImage } from "../components/TaggableImage";
import { TagForm } from "../components/TagForm";
import { Toolbar } from "../components/Toolbar";
import { exportAsJson, importFromJson } from "../utils/export";

/**
 * Feature card component for empty state
 */
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="feature-card-gradient rounded-xl p-4 text-center transition-all duration-300 hover:scale-[1.02]">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-medium text-slate-700">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
  );
}

/**
 * Hotspot Editor - Image tagging UI for product hotspots
 */
export function HotspotEditorPage() {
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

  const handleImport = useCallback(
    async (file: File) => {
      try {
        const data = await importFromJson(file);
        importData(data.image, data.tags);
      } catch (error) {
        alert(
          `Import failed: ${
            error instanceof Error ? error.message : "Unknown error"
          }`
        );
      }
    },
    [importData]
  );

  const handleNewImage = useCallback(() => {
    if (
      tags.length > 0 &&
      !window.confirm("This will clear existing tags. Continue?")
    ) {
      return;
    }
    document.getElementById("image-file-input")?.click();
  }, [tags.length]);

  const editingTag = editingId ? tags.find((t) => t.id === editingId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-enhanced">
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
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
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
                pendingPosition={pendingTag}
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
                  initialProduct={editingTag.product}
                  position={{ x: editingTag.x, y: editingTag.y }}
                  onSubmit={(label, product) =>
                    updateTag(editingTag.id, label, product)
                  }
                  onCancel={cancelEditTag}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer - Light & Minimal */}
      <footer className="border-t border-brand-light/30 bg-white/50 backdrop-blur-sm py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 gradient-primary rounded-md flex items-center justify-center">
              <Camera className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-medium text-brand-secondary">
              SpaceShare
            </span>
          </div>

          {/* Copyright */}
          <span className="text-xs text-slate-400">
            © 2025 SpaceShare. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
