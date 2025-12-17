"use client";

import {
  useCallback,
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
} from "react";
import { Camera, FocusIcon, ImagePlus, Download, Trash2 } from "lucide-react";
import { useImageTags } from "@/hooks/useImageTags";
import { ImageUploader } from "@/components/ImageUploader";
import { TaggableImage } from "@/components/TaggableImage";
import { TagForm } from "@/components/TagForm";
import { TagListPanel } from "@/components/TagListPanel";
import { Toolbar } from "@/components/Toolbar";
import { exportAsJson, importFromJson } from "@/lib/export";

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

  const [isDesktop, setIsDesktop] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const handleExport = useCallback(() => {
    exportAsJson(image, tags);
  }, [image, tags]);

  const handleImportChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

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
      event.target.value = "";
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

  const handleClear = useCallback(() => {
    if (window.confirm("Clear all tags?")) {
      clearAll();
    }
  }, [clearAll]);

  const handleEditFromPanel = useCallback(
    (id: string) => {
      startEditTag(id);
    },
    [startEditTag]
  );

  const handleDeleteFromPanel = useCallback(
    (id: string) => {
      if (window.confirm("Xoa tag nay?")) {
        deleteTag(id);
      }
    },
    [deleteTag]
  );

  const editingTag = editingId ? tags.find((t) => t.id === editingId) : null;

  const hasData = !!image || tags.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-enhanced">
      {/* Sticky header */}
      <Toolbar />

      {/* Page Header - Hero Section */}
      <div className="text-center pt-8 pb-4 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-light/20 rounded-full border border-brand-primary/30 backdrop-blur-sm mb-4">
          <FocusIcon className="w-4 h-4 text-brand-primary" />
          <span className="text-brand-primary font-medium text-xs sm:text-sm">
            Capture Space
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-3">
          Tag. Share. Earn.
        </h1>
        {/* Description */}
        <p className="text-brand-secondary text-lg max-w-xl mx-auto">
          Easily mark your favorite items in any image. Add prices and affiliate
          links to create a shoppable experience for your followers instantly
        </p>
      </div>

      {/* Main content area with sidebar */}
      <div className="flex-1 flex overflow-hidden gap-0 lg:gap-6">
        {/* Main content - grows to fill space */}
        <main className="flex-1 w-full overflow-y-auto p-4 md:px-4 md:pb-8">
          <div className="max-w-5xl mx-auto flex justify-center">
            {!image ? (
              // Empty state with uploader
              <div className="motion-safe:animate-fade-in">
                <div className="max-w-full mx-auto mt-4 md:mt-8">
                  <ImageUploader onImageSelect={setNewImage} />
                </div>

                {/* Feature hints */}
                <div className="max-w-2xl mx-auto lg:mx-0 mt-8 md:mt-10 lg:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FeatureCard
                    icon="📍"
                    title="Tag Your Essentials"
                    description="Tap anywhere on your image to pin products. Add prices and links to create a seamless shopping experience"
                  />
                  <FeatureCard
                    icon="📱"
                    title="Precision on Every Screen"
                    description="Tag with ease on any device. Pinch to zoom for detail, tap to tag with perfect accuracy"
                  />
                  <FeatureCard
                    icon="💾"
                    title="Smart Library Management"
                    description="Save and manage your tagged setups in a personal library. Access and update your product data anytime, anywhere"
                  />
                </div>
              </div>
            ) : (
              // Image tagging view
              <div className="flex gap-4 mt-4 md:mt-8">
                <div className="motion-safe:animate-fade-in lg:max-w-4xl">
                  <p className="text-sm text-slate-500 mb-3 lg:mb-4">
                    Click anywhere on your photo to tag a product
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

                  {/* Action Buttons - Below Image */}
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4 pt-4 border-t border-brand-light/30">
                    {/* New Image */}
                    <button
                      onClick={handleNewImage}
                      className="btn-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl"
                    >
                      <ImagePlus className="w-4 h-4" />
                      <span className="text-sm font-medium">New Image</span>
                    </button>

                    {/* Save/Export */}
                    <button
                      onClick={handleExport}
                      disabled={!hasData}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        hasData
                          ? "btn-primary"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>Save</span>
                    </button>

                    {/* Clear */}
                    <button
                      onClick={handleClear}
                      disabled={tags.length === 0}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        tags.length > 0
                          ? "bg-red-50 text-red-600 hover:bg-red-100 active:scale-95"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Clear</span>
                    </button>

                    {/* Tag count */}
                    {tags.length > 0 && (
                      <span className="px-3 py-1.5 rounded-full bg-brand-light/50 text-brand-primary text-xs font-semibold">
                        {tags.length} tag{tags.length !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>

                  {/* Hidden file input for import */}
                  <input
                    ref={importInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportChange}
                    className="hidden"
                  />
                </div>
                {/* Tag List Sidebar - Desktop only when image exists */}
                {image && isDesktop && (
                  <TagListPanel
                    tags={tags}
                    onEdit={handleEditFromPanel}
                    onDelete={handleDeleteFromPanel}
                  />
                )}
              </div>
            )}
          </div>
        </main>
      </div>
      {/* Mobile Tag List Panel - shows toggle button and bottom sheet */}
      {image && !isDesktop && (
        <TagListPanel
          tags={tags}
          onEdit={handleEditFromPanel}
          onDelete={handleDeleteFromPanel}
        />
      )}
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
