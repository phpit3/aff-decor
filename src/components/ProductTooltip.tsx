import type { MouseEvent } from "react";
import type { ImageTag, Platform } from "../types";

interface ProductTooltipProps {
  tag: ImageTag;
  position: "top" | "bottom" | "left" | "right";
  onEdit: () => void;
  onDelete: (e: MouseEvent) => void;
}

/**
 * Platform badge colors with brand-accurate colors
 */
const platformConfig: Record<Platform, { bg: string; gradient: string; text: string; label: string; icon: string }> = {
  shopee: { bg: "bg-[#EE4D2D]", gradient: "from-[#FF6B4D] to-[#EE4D2D]", text: "text-white", label: "Shopee", icon: "S" },
  tiki: { bg: "bg-[#1A94FF]", gradient: "from-[#4DB0FF] to-[#1A94FF]", text: "text-white", label: "Tiki", icon: "T" },
  lazada: { bg: "bg-[#0F146D]", gradient: "from-[#1E238C] to-[#0F146D]", text: "text-white", label: "Lazada", icon: "L" },
  tiktok: { bg: "bg-black", gradient: "from-[#333] to-black", text: "text-white", label: "TikTok", icon: "TT" },
  amazon: { bg: "bg-[#FF9900]", gradient: "from-[#FFAD33] to-[#FF9900]", text: "text-black", label: "Amazon", icon: "A" },
  other: { bg: "bg-slate-600", gradient: "from-slate-500 to-slate-600", text: "text-white", label: "Link", icon: "•" },
};

/**
 * Premium product tooltip with elegant glass design
 * Features smooth entrance animations, better visual hierarchy
 */
export function ProductTooltip({ tag, position, onEdit, onDelete }: ProductTooltipProps) {
  const { product } = tag;
  const hasProduct = product && (product.image || product.title || product.price);

  // Position classes for tooltip with proper spacing
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-4",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-4",
    left: "right-full top-1/2 -translate-y-1/2 mr-4",
    right: "left-full top-1/2 -translate-y-1/2 ml-4",
  };

  // Animation classes based on position
  const animationClasses = {
    top: "tooltip-enter-up",
    bottom: "tooltip-enter-down",
    left: "tooltip-enter-left",
    right: "tooltip-enter-right",
  };

  // Arrow position classes with proper alignment
  const arrowPositionClasses = {
    top: "top-full left-1/2 -translate-x-1/2 -mt-[6px]",
    bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-[6px]",
    left: "left-full top-1/2 -translate-y-1/2 -ml-[6px]",
    right: "right-full top-1/2 -translate-y-1/2 -mr-[6px]",
  };

  // Arrow rotation based on position
  const arrowRotation = {
    top: "rotate-45",
    bottom: "rotate-[225deg]",
    left: "rotate-[315deg]",
    right: "rotate-[135deg]",
  };

  // Simple tooltip for tags without product info
  if (!hasProduct) {
    return (
      <div className={`absolute z-30 ${positionClasses[position]} ${animationClasses[position]}`}>
        <div className="tooltip-simple-card">
          {/* Label with icon */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-3 h-3 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <span className="font-medium text-sm text-white">{tag.label}</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 ml-3">
            <button
              onClick={onEdit}
              className="tooltip-action-btn tooltip-action-btn-edit"
              aria-label="Sửa tag"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button
              onClick={onDelete}
              className="tooltip-action-btn tooltip-action-btn-delete"
              aria-label="Xóa tag"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Arrow connector */}
        <div className={`absolute ${arrowPositionClasses[position]}`}>
          <div className={`tooltip-arrow-simple ${arrowRotation[position]}`} />
        </div>
      </div>
    );
  }

  // Rich product tooltip - elegant card design
  const platform = product.platform || "other";
  const config = platformConfig[platform];

  return (
    <div className={`absolute z-30 ${positionClasses[position]} ${animationClasses[position]}`}>
      <div className="tooltip-product-card">
        {/* Card header with subtle gradient */}
        <div className="tooltip-card-header">
          {/* Product thumbnail with overlay */}
          <div className="tooltip-thumbnail-wrapper">
            {product.image ? (
              <>
                <img
                  src={product.image}
                  alt={product.title || tag.label}
                  className="tooltip-thumbnail-image"
                />
                {/* Platform badge */}
                <div className={`tooltip-platform-badge bg-gradient-to-br ${config.gradient} ${config.text}`}>
                  {config.icon}
                </div>
              </>
            ) : (
              <div className={`tooltip-thumbnail-placeholder bg-gradient-to-br ${config.gradient}`}>
                <span className={`text-xl font-bold ${config.text}`}>{config.label.charAt(0)}</span>
              </div>
            )}
          </div>

          {/* Product details */}
          <div className="tooltip-product-details">
            {/* Platform tag */}
            {product.image && (
              <span className={`tooltip-platform-tag bg-gradient-to-r ${config.gradient} ${config.text}`}>
                {config.label}
              </span>
            )}

            {/* Title */}
            <h4 className="tooltip-product-title">
              {product.title || tag.label}
            </h4>

            {/* Description */}
            {product.description && (
              <p className="tooltip-product-description">
                {product.description}
              </p>
            )}

            {/* Price */}
            {product.price && (
              <span className="tooltip-product-price">
                {product.price}
              </span>
            )}
          </div>
        </div>

        {/* Card footer with actions */}
        <div className="tooltip-card-footer">
          {/* Shop now CTA */}
          {product.link ? (
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="tooltip-cta-button"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Mua ngay</span>
              <svg className="w-3 h-3 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          ) : (
            <span className="tooltip-no-link">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              Chưa có link
            </span>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="tooltip-action-btn-card tooltip-action-btn-card-edit"
              aria-label="Sửa"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button
              onClick={onDelete}
              className="tooltip-action-btn-card tooltip-action-btn-card-delete"
              aria-label="Xóa"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Arrow connector */}
      <div className={`absolute ${arrowPositionClasses[position]}`}>
        <div className={`tooltip-arrow-card ${arrowRotation[position]}`} />
      </div>
    </div>
  );
}
