"use client";

import { useState, useEffect, useCallback } from "react";
import { Sheet } from "react-modal-sheet";
import { Tag, MapPin, Pencil, Trash2, ChevronUp, Package } from "lucide-react";
import type { ImageTag, Platform } from "@/types";

interface TagListPanelProps {
  tags: ImageTag[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Platform badge colors mapping
 */
const platformColors: Record<Platform, { bg: string; text: string }> = {
  shopee: { bg: "bg-orange-100", text: "text-orange-600" },
  tiki: { bg: "bg-blue-100", text: "text-blue-600" },
  lazada: { bg: "bg-purple-100", text: "text-purple-600" },
  tiktok: { bg: "bg-slate-800", text: "text-white" },
  amazon: { bg: "bg-amber-100", text: "text-amber-700" },
  other: { bg: "bg-slate-100", text: "text-slate-600" },
};

const platformLabels: Record<Platform, string> = {
  shopee: "Shopee",
  tiki: "Tiki",
  lazada: "Lazada",
  tiktok: "TikTok",
  amazon: "Amazon",
  other: "Khac",
};

/**
 * Single tag card component
 */
function TagCard({
  tag,
  onEdit,
  onDelete,
  index,
}: {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="tag-card-enter bg-white rounded-xl p-4 shadow-sm border border-slate-100
        transition-all duration-200 hover:shadow-md hover:scale-[1.02] hover:border-teal-200
        group relative"
      style={{ animationDelay: `${index * 50}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tag label and position */}
      <div className="flex items-start gap-3">
        {/* Tag icon */}
        <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center shadow-sm">
          <Tag className="w-4 h-4 text-slate-600" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Label */}
          <h4 className="font-medium text-slate-800 text-sm line-clamp-1">
            {tag.label}
          </h4>

          {/* Position */}
          <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
            <MapPin className="w-3 h-3" />
            <span>
              {tag.x.toFixed(1)}%, {tag.y.toFixed(1)}%
            </span>
          </div>

          {/* Product info */}
          {tag.product && (
            <div className="mt-2 space-y-1.5">
              {/* Platform badge */}
              {tag.product.platform && (
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium
                    ${platformColors[tag.product.platform].bg}
                    ${platformColors[tag.product.platform].text}`}
                >
                  {platformLabels[tag.product.platform]}
                </span>
              )}

              {/* Price */}
              {tag.product.price && (
                <p className="text-sm font-semibold text-teal-600">
                  {tag.product.price}
                </p>
              )}

              {/* Description */}
              {tag.product.description && (
                <p className="text-xs text-slate-500 line-clamp-2">
                  {tag.product.description}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action buttons - appear on hover */}
      <div
        className={`absolute top-3 right-3 flex items-center gap-1 transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}`}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
          className="w-7 h-7 flex items-center justify-center rounded-lg
            bg-slate-50 text-slate-400 hover:bg-teal-50 hover:text-teal-600
            transition-colors duration-150"
          aria-label="Edit tag"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="w-7 h-7 flex items-center justify-center rounded-lg
            bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500
            transition-colors duration-150"
          aria-label="Delete tag"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/**
 * Mobile tag card with always-visible actions
 */
function MobileTagCard({
  tag,
  onEdit,
  onDelete,
}: {
  tag: ImageTag;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      {/* Tag label and position */}
      <div className="flex items-start gap-3">
        {/* Tag icon */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600
          flex items-center justify-center shadow-sm"
        >
          <Tag className="w-5 h-5 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Label */}
          <h4 className="font-medium text-slate-800 line-clamp-1">
            {tag.label}
          </h4>

          {/* Position */}
          <div className="flex items-center gap-1 mt-0.5 text-xs text-slate-400">
            <MapPin className="w-3 h-3" />
            <span>
              {tag.x.toFixed(1)}%, {tag.y.toFixed(1)}%
            </span>
          </div>

          {/* Product info */}
          {tag.product && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {/* Platform badge */}
              {tag.product.platform && (
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                    ${platformColors[tag.product.platform].bg}
                    ${platformColors[tag.product.platform].text}`}
                >
                  {platformLabels[tag.product.platform]}
                </span>
              )}

              {/* Price */}
              {tag.product.price && (
                <span className="text-sm font-semibold text-teal-600">
                  {tag.product.price}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Actions - always visible on mobile */}
        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            className="w-9 h-9 flex items-center justify-center rounded-lg
              bg-slate-100 text-slate-500 active:bg-teal-100 active:text-teal-600
              transition-colors duration-150"
            aria-label="Edit tag"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={onDelete}
            className="w-9 h-9 flex items-center justify-center rounded-lg
              bg-slate-100 text-slate-500 active:bg-red-100 active:text-red-500
              transition-colors duration-150"
            aria-label="Delete tag"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Empty state component
 */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <Package className="w-8 h-8 text-slate-300" />
      </div>
      <h3 className="text-sm font-medium text-slate-600 mb-1">
        No tags yet
      </h3>
      <p className="text-xs text-slate-400 max-w-[200px]">
        Click on the image to add a product tag
      </p>
    </div>
  );
}

/**
 * Desktop sidebar panel
 */
function DesktopPanel({ tags, onEdit, onDelete }: TagListPanelProps) {
  return (
    <aside className="w-72 xl:w-80 flex-shrink-0 rounded-xl flex flex-col h-full">
      {/* Header */}
      <div className="p-4 backdrop-blur-sm rounded-t-xl">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600
            flex items-center justify-center"
          >
            {/* <Tag className="w-4 h-4 text-white" /> */}
            <svg
              className="w-3 h-3 md:w-5 md:h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {/* Shopping bag icon */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
          </div>
          <div>
            <h2 className="font-semibold text-slate-800 text-sm">
              Shop This Look
            </h2>
            <p className="text-xs text-slate-400">{tags.length} products</p>
          </div>
        </div>
      </div>

      {/* Tag list */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3">
        {tags.length === 0 ? (
          <EmptyState />
        ) : (
          tags.map((tag, index) => (
            <TagCard
              key={tag.id}
              tag={tag}
              index={index}
              onEdit={() => onEdit(tag.id)}
              onDelete={() => onDelete(tag.id)}
            />
          ))
        )}
      </div>
    </aside>
  );
}

/**
 * Mobile bottom sheet toggle button
 */
function MobileToggle({
  tagCount,
  onClick,
}: {
  tagCount: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30
        flex items-center gap-2 px-4 py-2.5 rounded-full
        bg-white shadow-lg border border-slate-200
        active:scale-95 transition-transform duration-150"
    >
      <Tag className="w-4 h-4 text-teal-600" />
      <span className="text-sm font-medium text-slate-700">{tagCount} tag</span>
      <ChevronUp className="w-4 h-4 text-slate-400" />
    </button>
  );
}

/**
 * Mobile bottom sheet panel
 */
function MobilePanel({ tags, onEdit, onDelete }: TagListPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEdit = useCallback(
    (id: string) => {
      setIsOpen(false);
      // Small delay to allow sheet to close
      setTimeout(() => onEdit(id), 200);
    },
    [onEdit]
  );

  const handleDelete = useCallback(
    (id: string) => {
      onDelete(id);
    },
    [onDelete]
  );

  return (
    <>
      {/* Toggle button */}
      <MobileToggle tagCount={tags.length} onClick={() => setIsOpen(true)} />

      {/* Bottom sheet */}
      <Sheet isOpen={isOpen} onClose={() => setIsOpen(false)} detent="content">
        <Sheet.Container className="!bg-slate-50 !rounded-t-2xl">
          <Sheet.Header>
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-3" />
            {/* Header */}
            <div className="px-4 pb-3 border-b border-slate-200/60">
              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600
                  flex items-center justify-center"
                >
                  <Tag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-800">
                    Shop This Look
                  </h2>
                  <p className="text-xs text-slate-400">
                    {tags.length} products tagged
                  </p>
                </div>
              </div>
            </div>
          </Sheet.Header>
          <Sheet.Content>
            <div className="px-4 py-4 pb-safe max-h-[60vh] overflow-y-auto space-y-3">
              {tags.length === 0 ? (
                <EmptyState />
              ) : (
                tags.map((tag) => (
                  <MobileTagCard
                    key={tag.id}
                    tag={tag}
                    onEdit={() => handleEdit(tag.id)}
                    onDelete={() => handleDelete(tag.id)}
                  />
                ))
              )}
            </div>
          </Sheet.Content>
        </Sheet.Container>
        <Sheet.Backdrop onTap={() => setIsOpen(false)} />
      </Sheet>
    </>
  );
}

/**
 * Responsive TagListPanel - sidebar on desktop, bottom sheet on mobile
 */
export function TagListPanel({ tags, onEdit, onDelete }: TagListPanelProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Only show on desktop as sidebar
  if (!isMobile) {
    return <DesktopPanel tags={tags} onEdit={onEdit} onDelete={onDelete} />;
  }

  // Mobile: show toggle button and bottom sheet
  return <MobilePanel tags={tags} onEdit={onEdit} onDelete={onDelete} />;
}

/**
 * Export desktop panel separately for use in layout
 */
export { DesktopPanel as TagListSidebar };
