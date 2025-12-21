"use client";

import {
  useState,
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent,
  type FormEvent,
} from "react";
import { Sheet } from "react-modal-sheet";
import type { ProductInfo, Platform } from "@/types";

interface TagFormProps {
  initialValue?: string;
  initialProduct?: ProductInfo;
  position: { x: number; y: number };
  onSubmit: (label: string, product?: ProductInfo) => void;
  onCancel: () => void;
}

const platforms: { value: Platform; label: string; color: string }[] = [
  { value: "shopee", label: "Shopee", color: "bg-orange-500" },
  { value: "tiki", label: "Tiki", color: "bg-blue-500" },
  { value: "lazada", label: "Lazada", color: "bg-purple-600" },
  { value: "tiktok", label: "TikTok", color: "bg-black" },
  { value: "amazon", label: "Amazon", color: "bg-amber-500" },
  { value: "other", label: "Khác", color: "bg-slate-500" },
];

/**
 * Desktop inline form positioned near the marker
 */
function InlineForm({
  initialValue = "",
  initialProduct,
  onSubmit,
  onCancel,
  position,
}: TagFormProps) {
  const [label, setLabel] = useState(initialValue);
  const [showAdvanced, setShowAdvanced] = useState(!!initialProduct?.link);
  const [product, setProduct] = useState<ProductInfo>(initialProduct || {});
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmed = label.trim();
      if (trimmed) {
        const productData = showAdvanced
          ? {
              ...product,
              title: product.title || trimmed,
            }
          : undefined;
        onSubmit(trimmed, productData);
      }
    },
    [label, product, showAdvanced, onSubmit]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !showAdvanced) handleSubmit();
      else if (e.key === "Escape") onCancel();
    },
    [handleSubmit, onCancel, showAdvanced]
  );

  // Position form near marker, clamped to viewport
  const formStyle = {
    left: `clamp(1rem, ${position.x}%, calc(100% - 18rem))`,
    top: `${Math.min(position.y + 5, 60)}%`,
  };

  return (
    <div
      className="absolute z-40 motion-safe:animate-scale-in"
      style={formStyle}
      onClick={(e) => e.stopPropagation()}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-xl border border-slate-200 p-4 w-72"
      >
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Tên sản phẩm
        </label>
        <input
          ref={inputRef}
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập tên sản phẩm..."
          className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent
            transition-shadow"
        />

        {/* Toggle advanced fields */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="mt-3 text-xs text-teal-600 hover:text-teal-700 flex items-center gap-1"
        >
          <svg
            className={`w-3 h-3 transition-transform ${
              showAdvanced ? "rotate-90" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
          {showAdvanced ? "Ẩn thông tin chi tiết" : "Thêm thông tin sản phẩm"}
        </button>

        {/* Advanced product fields */}
        {showAdvanced && (
          <div className="mt-3 pt-3 border-t border-slate-100 space-y-3">
            {/* Platform */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Nền tảng
              </label>
              <div className="flex flex-wrap gap-1.5">
                {platforms.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() =>
                      setProduct({ ...product, platform: p.value })
                    }
                    className={`px-2 py-1 text-[10px] font-medium rounded-full transition-all ${
                      product.platform === p.value
                        ? `${p.color} text-white`
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Giá
              </label>
              <input
                type="text"
                value={product.price || ""}
                onChange={(e) =>
                  setProduct({ ...product, price: e.target.value })
                }
                placeholder="VD: ₫299.000"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            {/* Link */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Link sản phẩm
              </label>
              <input
                type="url"
                value={product.link || ""}
                onChange={(e) =>
                  setProduct({ ...product, link: e.target.value })
                }
                placeholder="https://..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Mô tả ngắn
              </label>
              <textarea
                value={product.description || ""}
                onChange={(e) =>
                  setProduct({ ...product, description: e.target.value })
                }
                placeholder="Mô tả sản phẩm..."
                rows={2}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              />
            </div>
          </div>
        )}

        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 btn-secondary"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={!label.trim()}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Lưu
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">
          Enter để lưu - Esc để hủy
        </p>
      </form>
    </div>
  );
}

/**
 * Mobile bottom sheet form
 */
function BottomSheetForm({
  initialValue = "",
  initialProduct,
  onSubmit,
  onCancel,
}: Omit<TagFormProps, "position">) {
  const [label, setLabel] = useState(initialValue);
  const [showAdvanced, setShowAdvanced] = useState(!!initialProduct?.link);
  const [product, setProduct] = useState<ProductInfo>(initialProduct || {});
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Delay focus to let sheet animate
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      const trimmed = label.trim();
      if (trimmed) {
        const productData = showAdvanced
          ? {
              ...product,
              title: product.title || trimmed,
            }
          : undefined;
        onSubmit(trimmed, productData);
      }
    },
    [label, product, showAdvanced, onSubmit]
  );

  return (
    <Sheet isOpen onClose={onCancel} detent="content">
      <Sheet.Container className="!bg-white !rounded-t-2xl">
        <Sheet.Header>
          <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-3" />
        </Sheet.Header>
        <Sheet.Content>
          <form onSubmit={handleSubmit} className="px-4 pb-safe">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              {initialValue ? "Sửa thẻ" : "Thêm sản phẩm"}
            </h2>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Tên sản phẩm
            </label>
            <input
              ref={inputRef}
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Nhập tên sản phẩm..."
              className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />

            {/* Toggle advanced fields */}
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="mt-4 text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  showAdvanced ? "rotate-90" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
              {showAdvanced
                ? "Ẩn thông tin chi tiết"
                : "Thêm thông tin sản phẩm"}
            </button>

            {/* Advanced product fields */}
            {showAdvanced && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
                {/* Platform */}
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Nền tảng
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {platforms.map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() =>
                          setProduct({ ...product, platform: p.value })
                        }
                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                          product.platform === p.value
                            ? `${p.color} text-white`
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Giá
                  </label>
                  <input
                    type="text"
                    value={product.price || ""}
                    onChange={(e) =>
                      setProduct({ ...product, price: e.target.value })
                    }
                    placeholder="VD: ₫299.000"
                    className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                      focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                {/* Link */}
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Link sản phẩm
                  </label>
                  <input
                    type="url"
                    value={product.link || ""}
                    onChange={(e) =>
                      setProduct({ ...product, link: e.target.value })
                    }
                    placeholder="https://..."
                    className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                      focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Mô tả ngắn
                  </label>
                  <textarea
                    value={product.description || ""}
                    onChange={(e) =>
                      setProduct({ ...product, description: e.target.value })
                    }
                    placeholder="Mô tả sản phẩm..."
                    rows={3}
                    className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl
                      focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-4 mb-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 btn-secondary py-3"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={!label.trim()}
                className="flex-1 btn-primary py-3 disabled:opacity-50"
              >
                Lưu
              </button>
            </div>
          </form>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={onCancel} />
    </Sheet>
  );
}

/**
 * Responsive tag form - bottom sheet on mobile, inline on desktop
 */
export function TagForm(props: TagFormProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return <BottomSheetForm {...props} />;
  }
  return <InlineForm {...props} />;
}
