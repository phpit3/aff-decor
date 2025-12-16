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
const platformConfig: Record<Platform, { bg: string; text: string; label: string; icon: string }> = {
  shopee: { bg: "bg-[#EE4D2D]", text: "text-white", label: "Shopee", icon: "S" },
  tiki: { bg: "bg-[#1A94FF]", text: "text-white", label: "Tiki", icon: "T" },
  lazada: { bg: "bg-[#0F146D]", text: "text-white", label: "Lazada", icon: "L" },
  tiktok: { bg: "bg-black", text: "text-white", label: "TikTok", icon: "TT" },
  amazon: { bg: "bg-[#FF9900]", text: "text-black", label: "Amazon", icon: "A" },
  other: { bg: "bg-slate-600", text: "text-white", label: "Link", icon: "•" },
};

/**
 * Compact product tooltip with horizontal layout
 * Displays product info in a space-efficient card with smooth animations
 */
export function ProductTooltip({ tag, position, onEdit, onDelete }: ProductTooltipProps) {
  const { product } = tag;
  const hasProduct = product && (product.image || product.title || product.price);

  // Position classes for tooltip
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
    left: "right-full top-1/2 -translate-y-1/2 mr-3",
    right: "left-full top-1/2 -translate-y-1/2 ml-3",
  };

  // Arrow position classes with rounded appearance
  const arrowPositionClasses = {
    top: "top-full left-1/2 -translate-x-1/2 -mt-[5px]",
    bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-[5px]",
    left: "left-full top-1/2 -translate-y-1/2 -ml-[5px]",
    right: "right-full top-1/2 -translate-y-1/2 -mr-[5px]",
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
      <div className={`absolute z-30 ${positionClasses[position]}`}>
        <div className="product-tooltip-simple">
          <span className="font-medium text-sm">{tag.label}</span>
          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={onEdit}
              className="w-6 h-6 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              aria-label="Sửa tag"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button
              onClick={onDelete}
              className="w-6 h-6 flex items-center justify-center rounded-full bg-red-500/20 text-red-300 hover:bg-red-500 hover:text-white transition-colors"
              aria-label="Xóa tag"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        {/* Rounded arrow */}
        <div className={`absolute ${arrowPositionClasses[position]}`}>
          <div className={`w-2.5 h-2.5 bg-gradient-to-br from-slate-700 to-slate-800 rounded-[2px] ${arrowRotation[position]}`} />
        </div>
      </div>
    );
  }

  // Rich product tooltip - compact horizontal layout
  const platform = product.platform || "other";
  const config = platformConfig[platform];

  return (
    <div className={`absolute z-30 ${positionClasses[position]}`}>
      <div className="product-tooltip-compact">
        {/* Horizontal layout: Image | Content */}
        <div className="flex gap-2.5">
          {/* Product thumbnail */}
          {product.image ? (
            <div className="relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-slate-100">
              <img
                src={product.image}
                alt={product.title || tag.label}
                className="w-full h-full object-cover"
              />
              {/* Platform badge overlay */}
              <div className={`absolute bottom-0.5 right-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center text-[8px] font-bold ${config.bg} ${config.text}`}>
                {config.icon}
              </div>
            </div>
          ) : (
            /* Platform badge when no image */
            <div className={`flex-shrink-0 w-16 h-16 rounded-lg flex items-center justify-center ${config.bg}`}>
              <span className={`text-lg font-bold ${config.text}`}>{config.label.charAt(0)}</span>
            </div>
          )}

          {/* Product info column */}
          <div className="flex-1 min-w-0 py-0.5">
            {/* Platform tag + Title row */}
            <div className="flex items-start gap-1.5">
              {product.image && (
                <span className={`flex-shrink-0 px-1.5 py-0.5 rounded text-[9px] font-semibold ${config.bg} ${config.text}`}>
                  {config.label}
                </span>
              )}
            </div>

            {/* Title */}
            <h4 className="font-semibold text-[13px] text-slate-800 line-clamp-1 leading-snug mt-0.5">
              {product.title || tag.label}
            </h4>

            {/* Description */}
            {product.description && (
              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                {product.description}
              </p>
            )}

            {/* Price row */}
            <div className="flex items-center justify-between mt-1">
              {product.price && (
                <span className="text-sm font-bold text-teal-600">
                  {product.price}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer: CTA + Actions */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/80">
          {/* Shop now CTA */}
          {product.link ? (
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="product-tooltip-cta"
            >
              <span>Mua ngay</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          ) : (
            <span className="text-[11px] text-slate-400">Chưa có link</span>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="product-tooltip-action"
              aria-label="Sửa"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button
              onClick={onDelete}
              className="product-tooltip-action text-red-400 hover:text-red-600 hover:bg-red-50"
              aria-label="Xóa"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Rounded arrow with layered shadow */}
      <div className={`absolute ${arrowPositionClasses[position]}`}>
        <div className={`w-2.5 h-2.5 bg-white rounded-[2px] ${arrowRotation[position]} product-tooltip-arrow`} />
      </div>
    </div>
  );
}
