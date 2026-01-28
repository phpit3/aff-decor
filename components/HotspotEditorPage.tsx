"use client";

import {
  useCallback,
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
} from "react";
import { motion } from "framer-motion";
import {
  FocusIcon,
  ImagePlus,
  Download,
  Trash2,
  FileEdit,
  Check,
  Home,
  Link2,
  TrendingUp,
} from "lucide-react";
import { useImageTags } from "@/hooks/useImageTags";
import { ImageUploader } from "@/components/ImageUploader";
import { TaggableImage } from "@/components/TaggableImage";
import { TagForm } from "@/components/TagForm";
import { TagListPanel } from "@/components/TagListPanel";
import { Toolbar } from "@/components/Toolbar";
import {
  SpaceDetailsForm,
  type SpaceDetails,
} from "@/components/SpaceDetailsForm";
import { exportAsJson, importFromJson } from "@/lib/export";
import { Logo } from "./ui/logo";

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
  const [spaceDetails, setSpaceDetails] = useState<SpaceDetails | null>(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    {
      id: 1,
      step: 1,
      icon: Home,
      title: "Curate Your Space",
      description: "Upload photos of your beautiful spaces and products",
      gradient: "from-teal-500 to-cyan-500",
      ringColor: "ring-teal-200",
      bgGlow: "bg-teal-500/10",
      demo: "Take photos → Upload images → Tag products",
    },
    {
      id: 2,
      step: 2,
      icon: Link2,
      title: "Add Affiliate Links",
      description: "Connect products to your favorite affiliate programs",
      gradient: "from-amber-500 to-orange-500",
      ringColor: "ring-amber-200",
      bgGlow: "bg-amber-500/10",
      demo: "Choose products → Add affiliate links → Share with audience",
    },
    {
      id: 3,
      step: 3,
      icon: TrendingUp,
      title: "Earn While You Share",
      description: "Turn your design passion into a revenue stream",
      gradient: "from-purple-500 to-pink-500",
      ringColor: "ring-purple-200",
      bgGlow: "bg-purple-500/10",
      demo: "People click → They purchase → You earn commission",
    },
  ];

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const handleExport = useCallback(() => {
    exportAsJson(image, tags, spaceDetails || undefined);
  }, [image, tags, spaceDetails]);

  const handleSaveSpaceDetails = useCallback((data: SpaceDetails) => {
    setSpaceDetails(data);
    setShowDetailsForm(false);
  }, []);

  const handleImportChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      try {
        const data = await importFromJson(file);
        importData(data.image, data.tags);
        // Load space details if available (v2 format)
        if (data.space) {
          setSpaceDetails(data.space);
        }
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
    <div className="min-h-screen relative flex flex-col bg-white">
      {/* Decorative Grid Pattern & Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Sticky header */}
      <Toolbar />

      {/* Page Header - Hero Section with animations */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center pt-8 pb-4 px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-light/20 rounded-full border border-brand-primary/30 backdrop-blur-sm mb-4">
          <FocusIcon className="w-4 h-4 text-brand-primary" />
          <span className="text-brand-primary font-medium text-xs sm:text-sm">
            Capture Space
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-brand-dark mb-1.5">
          Tag. Share. Earn.
        </h1>
        {/* Description */}
        <p className="text-brand-secondary text-base max-w-xl mx-auto">
          Tag favorites and add shop links to earn instantly
        </p>
      </motion.div>

      {/* Main content area with sidebar */}
      <div className="relative z-40 flex-1 flex overflow-hidden gap-0 lg:gap-6">
        {/* Main content - grows to fill space */}
        <main className="flex-1 w-full overflow-y-auto p-4 md:px-4 md:pb-8">
          <div className="max-w-5xl mx-auto flex justify-center">
            {!image ? (
              // Empty state with uploader
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="max-w-full mx-auto mt-4 md:mt-8">
                  <ImageUploader onImageSelect={setNewImage} />
                </div>

                {/* Feature hints */}
                <div className="max-w-2xl mx-auto lg:mx-0 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              </motion.div>
            ) : (
              // Image tagging view
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex gap-4 mt-4 md:mt-8"
              >
                <div className="lg:max-w-4xl">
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

                  {/* Action Buttons - Icon + Label (vertical on mobile, horizontal on desktop) */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-brand-light/30">
                    {/* Group 1: Initialization */}
                    <div className="flex items-center gap-2 lg:gap-1">
                      <button
                        onClick={handleNewImage}
                        className="flex flex-col lg:flex-row items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all active:scale-95"
                      >
                        <ImagePlus className="w-5 h-5" />
                        <span className="text-[10px] lg:text-sm font-medium">
                          New
                        </span>
                      </button>
                      <button
                        onClick={handleClear}
                        disabled={tags.length === 0}
                        className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 rounded-xl transition-all active:scale-95 ${
                          tags.length > 0
                            ? "text-slate-500 hover:text-red-600 hover:bg-red-50"
                            : "text-slate-300 cursor-not-allowed"
                        }`}
                      >
                        <Trash2 className="w-5 h-5" />
                        <span className="text-[10px] lg:text-sm font-medium">
                          Clear
                        </span>
                      </button>
                      {tags.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-xs lg:text-sm font-medium">
                          {tags.length} tag{tags.length !== 1 ? "s" : ""}
                        </span>
                      )}
                    </div>

                    {/* Group 2: Edit & Save */}
                    <div className="flex items-center gap-2 lg:gap-4">
                      <button
                        onClick={() => setShowDetailsForm(true)}
                        className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 rounded-xl transition-all active:scale-95 border-2 ${
                          spaceDetails
                            ? "text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
                            : "text-brand-primary bg-brand-light/40 border-brand-primary/30 hover:bg-brand-light/60 hover:border-brand-primary/50"
                        }`}
                      >
                        {spaceDetails ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <FileEdit className="w-5 h-5" />
                        )}
                        <span className="text-[10px] lg:text-sm font-medium">
                          {spaceDetails ? "Edit" : "Details"}
                        </span>
                      </button>
                      <button
                        onClick={handleExport}
                        disabled={!hasData}
                        className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-2 px-3 lg:px-5 py-1.5 lg:py-2 rounded-xl transition-all active:scale-95 ${
                          hasData
                            ? "gradient-primary text-white shadow-md hover:shadow-lg"
                            : "bg-slate-100 text-slate-300 cursor-not-allowed"
                        }`}
                      >
                        <Download className="w-5 h-5" />
                        <span className="text-[10px] lg:text-sm font-medium">
                          Save
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Space Details Preview */}
                  {spaceDetails && (
                    <div className="mt-3 p-3 bg-white/80 rounded-xl border border-brand-light/30">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-brand-dark truncate">
                            {spaceDetails.title}
                          </h3>
                          {spaceDetails.description && (
                            <p className="text-xs text-brand-secondary line-clamp-1 mt-0.5">
                              {spaceDetails.description}
                            </p>
                          )}
                          <div className="flex items-center gap-2 mt-1.5">
                            {spaceDetails.author_name && (
                              <span className="text-[10px] text-slate-500">
                                by {spaceDetails.author_name}
                              </span>
                            )}
                            {spaceDetails.category && (
                              <span className="text-[10px] px-2 py-0.5 bg-brand-light/50 text-brand-primary rounded-full">
                                {spaceDetails.category.replace("_", " ")}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => setShowDetailsForm(true)}
                          className="text-xs text-brand-primary hover:underline flex-shrink-0"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  )}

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
              </motion.div>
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

      {/* Space Details Form */}
      <SpaceDetailsForm
        isOpen={showDetailsForm}
        initialData={spaceDetails || undefined}
        onSave={handleSaveSpaceDetails}
        onClose={() => setShowDetailsForm(false)}
      />
    </div>
  );
}
