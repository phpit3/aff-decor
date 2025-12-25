"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Eye,
  ShoppingBag,
  Camera,
  Sparkles,
  ExternalLink,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  BookOpen,
  Share2,
  Copy,
  Check,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Toolbar } from "@/components/Toolbar";
import { getPostById, getCurrencySymbol } from "@/lib/mock-data";
import type { ProductTag } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Logo } from "./ui/logo";

interface FeedDetailPageProps {
  postId: string;
}

/**
 * Impressive product card with hover effects and visual hierarchy
 */
function ImpressiveProductCard({
  tag,
  index,
  isHighlighted,
  onHover,
  onLeave,
}: {
  tag: ProductTag;
  index: number;
  isHighlighted: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        stiffness: 200,
        damping: 20,
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={cn(
        "relative bg-white rounded-2xl overflow-hidden transition-all duration-300",
        "border-2 group cursor-pointer",
        isHighlighted
          ? "border-brand-primary shadow-2xl shadow-brand-primary/20 ring-4 ring-brand-primary/10"
          : "border-brand-light/30 shadow-lg hover:shadow-xl hover:border-brand-primary/50"
      )}
    >
      {/* Highlight indicator */}
      {isHighlighted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-3 right-3 z-10"
        >
          <div className="w-3 h-3 bg-brand-primary rounded-full animate-pulse" />
        </motion.div>
      )}

      {/* Product Image Placeholder with gradient */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-light/60 via-brand-light/30 to-white overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: isHighlighted ? 1.1 : 1,
              rotate: isHighlighted ? 5 : 0,
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ShoppingBag
              className={cn(
                "w-16 h-16 transition-colors duration-300",
                isHighlighted ? "text-brand-primary" : "text-brand-primary/30"
              )}
            />
          </motion.div>
        </div>

        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

        {/* Price badge */}
        {tag.price && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="absolute top-3 left-3 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full shadow-lg"
          >
            <span className="text-lg font-bold text-brand-primary">
              {getCurrencySymbol(tag.currency)}
              {tag.price.toFixed(0)}
            </span>
          </motion.div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-brand-dark text-lg line-clamp-1 group-hover:text-brand-primary transition-colors">
            {tag.product_name}
          </h3>
          {tag.description && (
            <p className="text-sm text-brand-secondary line-clamp-2 mt-1">
              {tag.description}
            </p>
          )}
        </div>

        {/* Shop Now Button */}
        {tag.product_url && (
          <a
            href={tag.product_url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300",
              isHighlighted
                ? "gradient-primary text-white shadow-lg shadow-brand-primary/30"
                : "bg-brand-light/50 text-brand-dark hover:gradient-primary hover:text-white hover:shadow-lg"
            )}
          >
            <span>Shop Now</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Image Lightbox Modal with zoom capability and interactive product tags
 */
function ImageLightbox({
  isOpen,
  onClose,
  imageUrl,
  imageAlt,
  tags,
  activeTagId,
  onTagHover,
  onTagLeave,
}: {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  imageAlt: string;
  tags?: ProductTag[];
  activeTagId: string | null;
  onTagHover: (id: string) => void;
  onTagLeave: () => void;
}) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Reset zoom when modal closes
  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      setZoomPosition({ x: 50, y: 50 });
    }
  }, [isOpen]);

  const handleImageClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isZoomed) {
        setIsZoomed(false);
      } else {
        // Calculate click position for zoom origin
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setZoomPosition({ x, y });
        setIsZoomed(true);
      }
    },
    [isZoomed]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isZoomed) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setZoomPosition({ x, y });
      }
    },
    [isZoomed]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1 }}
            onClick={onClose}
            className="absolute top-4 right-4 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
          >
            <X className="w-6 h-6" />
          </motion.button>

          {/* Zoom indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm"
          >
            {isZoomed ? (
              <>
                <ZoomOut className="w-4 h-4" />
                <span>Click to zoom out</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-4 h-4" />
                <span>Click to zoom in</span>
              </>
            )}
          </motion.div>

          {/* Image container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative max-w-[90vw] max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl",
              isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            )}
          >
            {/* Image wrapper for zoom effect */}
            <div
              className="relative overflow-hidden"
              onClick={handleImageClick}
              onMouseMove={handleMouseMove}
            >
              <motion.img
                src={imageUrl}
                alt={imageAlt}
                animate={{
                  scale: isZoomed ? 2.5 : 1,
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full h-auto max-h-[85vh] object-contain"
                draggable={false}
              />

              {/* Interactive Product Tags (only visible when not zoomed) */}
              <AnimatePresence>
                {!isZoomed &&
                  tags?.map((tag, idx) => {
                    const isActive = activeTagId === tag.id;
                    return (
                      <motion.button
                        key={tag.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: isActive ? 1.3 : 1,
                          opacity: 1,
                        }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{
                          delay: 0.3 + idx * 0.1,
                          type: "spring",
                          stiffness: 300,
                        }}
                        onMouseEnter={() => onTagHover(tag.id)}
                        onMouseLeave={onTagLeave}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (tag.product_url) {
                            window.open(tag.product_url, "_blank");
                          }
                        }}
                        className={cn(
                          "absolute w-12 h-12 sm:w-14 sm:h-14 -ml-6 sm:-ml-7 -mt-6 sm:-mt-7 rounded-full flex items-center justify-center",
                          "transition-all duration-300 backdrop-blur-md border-2",
                          isActive
                            ? "bg-brand-primary border-white shadow-2xl shadow-brand-primary/50 z-20"
                            : "bg-white/60 border-white/80 shadow-xl hover:bg-white/90 z-10"
                        )}
                        style={{
                          left: `${tag.x}%`,
                          top: `${tag.y}%`,
                        }}
                      >
                        <ShoppingBag
                          className={cn(
                            "w-5 h-5 sm:w-6 sm:h-6 transition-colors",
                            isActive ? "text-white" : "text-brand-primary"
                          )}
                        />
                        {/* Pulse ring when active */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 1, opacity: 0.8 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="absolute inset-0 rounded-full border-2 border-brand-primary"
                          />
                        )}
                      </motion.button>
                    );
                  })}
              </AnimatePresence>
            </div>

            {/* Product info tooltip when tag is hovered (in lightbox) */}
            <AnimatePresence>
              {!isZoomed && activeTagId && tags && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  {(() => {
                    const tag = tags.find((t) => t.id === activeTagId);
                    if (!tag) return null;
                    return (
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                          <ShoppingBag className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-brand-dark truncate">
                            {tag.product_name}
                          </h4>
                          {tag.description && (
                            <p className="text-sm text-brand-secondary line-clamp-1">
                              {tag.description}
                            </p>
                          )}
                          {tag.price && (
                            <p className="text-lg font-bold text-brand-primary mt-0.5">
                              {getCurrencySymbol(tag.currency)}
                              {tag.price.toFixed(0)}
                            </p>
                          )}
                        </div>
                        {tag.product_url && (
                          <a
                            href={tag.product_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-shadow"
                          >
                            <span>Shop</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Story Drawer - Slide-out panel for full description
 */
function StoryDrawer({
  isOpen,
  onClose,
  title,
  description,
  authorName,
  category,
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  authorName?: string;
  category?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || "Check out this space",
          text: description?.slice(0, 100) || "",
          url: window.location.href,
        });
      } catch {
        /* cancelled */
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback */
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[400px] bg-white shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between px-5 py-4 bg-white border-b border-brand-light/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark">The Story</h2>
                  <p className="text-xs text-brand-secondary">
                    Behind this space
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-brand-light/50 text-brand-secondary hover:bg-brand-light hover:text-brand-dark transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto h-[calc(100%-72px)] px-5 py-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-primary to-brand-primary/70 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                  {authorName?.charAt(0) || "A"}
                </div>
                <div>
                  <p className="font-semibold text-brand-dark text-lg">
                    {authorName || "Anonymous"}
                  </p>
                  <p className="text-sm text-brand-secondary">Creator</p>
                </div>
              </div>

              {title && (
                <h3 className="text-2xl font-bold text-brand-dark leading-tight">
                  {title}
                </h3>
              )}

              {category && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-light/50 text-brand-primary text-sm font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  {category.replace(/_/g, " ")}
                </span>
              )}

              {description && (
                <div className="space-y-4">
                  <div className="h-px bg-gradient-to-r from-transparent via-brand-light to-transparent" />
                  <p className="text-brand-secondary leading-relaxed whitespace-pre-wrap">
                    {description}
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-brand-light to-transparent" />
                </div>
              )}

              <div className="space-y-3">
                <p className="text-sm font-semibold text-brand-dark">
                  Share this space
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleShare}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-brand-light/50 hover:bg-brand-light text-brand-dark rounded-xl font-medium text-sm transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all",
                      copied
                        ? "bg-green-50 text-green-600"
                        : "bg-brand-light/50 hover:bg-brand-light text-brand-dark"
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function FeedDetailPage({ postId }: FeedDetailPageProps) {
  const post = getPostById(postId);
  const [isLiked, setIsLiked] = useState(false);
  const [hoveredTagId, setHoveredTagId] = useState<string | null>(null);
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isStoryDrawerOpen, setIsStoryDrawerOpen] = useState(false);

  // Combine hover states - highlight when either image tag or product card is hovered
  const activeTagId = hoveredTagId || hoveredProductId;

  if (!post) {
    notFound();
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const openLightbox = useCallback(() => {
    setIsLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  const openStoryDrawer = useCallback(() => {
    setIsStoryDrawerOpen(true);
  }, []);

  const closeStoryDrawer = useCallback(() => {
    setIsStoryDrawerOpen(false);
  }, []);

  return (
    <div className="min-h-screen relative bg-white">
      {/* Decorative Grid Pattern & Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Sticky header */}
      <Toolbar />

      {/* Main Content */}
      <main className="relative flex-1 z-40">
        {/* Back Navigation - Full width */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              href="/feeds"
              className="inline-flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Discover</span>
            </Link>
          </motion.div>
        </div>

        {/* Split Screen Layout */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 overflow-hidden md:overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            {/* Left Side - Hero Image (Sticky on desktop) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:sticky lg:top-24 lg:self-start"
            >
              {/* Hero Image Container */}
              <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image_url}
                  alt={post.title || "Post image"}
                  className="w-full h-auto object-cover"
                />

                {/* Interactive Product Tags on Image */}
                <AnimatePresence>
                  {post.tags?.map((tag, idx) => {
                    const isActive = activeTagId === tag.id;
                    return (
                      <motion.button
                        key={tag.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: isActive ? 1.3 : 1,
                          opacity: 1,
                        }}
                        transition={{
                          delay: 0.3 + idx * 0.1,
                          type: "spring",
                          stiffness: 300,
                        }}
                        onMouseEnter={() => setHoveredTagId(tag.id)}
                        onMouseLeave={() => setHoveredTagId(null)}
                        className={cn(
                          "absolute w-10 h-10 sm:w-12 sm:h-12 -ml-5 sm:-ml-6 -mt-5 sm:-mt-6 rounded-full flex items-center justify-center",
                          "transition-all duration-300 backdrop-blur-md border-2",
                          isActive
                            ? "bg-brand-primary border-white shadow-2xl shadow-brand-primary/50 z-20"
                            : "bg-white/60 border-white/80 shadow-xl hover:bg-white/90 z-10"
                        )}
                        style={{
                          left: `${tag.x}%`,
                          top: `${tag.y}%`,
                        }}
                      >
                        <ShoppingBag
                          className={cn(
                            "w-4 h-4 sm:w-5 sm:h-5 transition-colors",
                            isActive ? "text-white" : "text-brand-primary"
                          )}
                        />
                        {/* Pulse ring when active */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 1, opacity: 0.8 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="absolute inset-0 rounded-full border-2 border-brand-primary"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {/* Category Badge */}
                {post.category && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute top-4 right-14 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-brand-dark text-xs font-semibold uppercase tracking-wide shadow-lg"
                  >
                    {post.category.replace(/_/g, " ")}
                  </motion.div>
                )}

                {/* View Full Image Button */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={openLightbox}
                  className="absolute top-3.5 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-lg z-30"
                  aria-label="View full image"
                >
                  <Maximize2 className="w-5 h-5" />
                </motion.button>

                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

                {/* Post info overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-sm font-bold border border-white/30">
                      {post.author_name?.charAt(0) || "A"}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {post.author_name || "Anonymous"}
                      </p>
                      <p className="text-xs text-white/80">Creator</p>
                    </div>
                  </div>
                  {post.title && (
                    <h1 className="text-xl sm:text-2xl font-bold mb-1 drop-shadow-lg">
                      {post.title}
                    </h1>
                  )}
                  {post.description && (
                    <p className="text-sm text-white/90 line-clamp-2 lg:hidden">
                      {post.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Stats below image */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 mt-4"
              >
                <button
                  onClick={handleLike}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all font-medium",
                    isLiked
                      ? "bg-red-50 text-red-500"
                      : "bg-white/80 text-brand-secondary hover:text-red-500 hover:bg-red-50"
                  )}
                >
                  <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
                  <span>{(post.likes || 0) + (isLiked ? 1 : 0)}</span>
                </button>

                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 text-brand-secondary">
                  <Eye className="w-5 h-5" />
                  <span className="font-medium">{post.views || 0}</span>
                </div>

                {/* Read Story Button - Same line */}
                {post.description && (
                  <button
                    onClick={openStoryDrawer}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/80 text-brand-secondary hover:text-brand-primary hover:bg-white transition-all group ml-auto"
                  >
                    <BookOpen className="w-4 h-4 group-hover:text-brand-primary transition-colors" />
                    <span className="text-sm hidden md:block">
                      Read the story
                    </span>
                    <span className="text-sm block md:hidden">Story</span>
                  </button>
                )}
              </motion.div>
            </motion.div>

            {/* Right Side - Shop This Look */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {/* Shop This Look Header */}
              <div className="mb-6 sm:mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 mb-3"
                >
                  <div className="relative">
                    <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/30">
                      <ShoppingBag className="w-7 h-7 text-white" />
                    </div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -top-1 -right-1"
                    >
                      <Sparkles className="w-5 h-5 text-yellow-400" />
                    </motion.div>
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-brand-dark">
                      Shop this Look
                    </h2>
                    <p className="text-brand-secondary">
                      {post.tags?.length || 0} curated product
                      {post.tags?.length !== 1 ? "s" : ""} • Tap to explore
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-2 text-sm text-brand-secondary bg-brand-light/30 rounded-full px-4 py-2 w-fit"
                >
                  <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse" />
                  <span>Hover products to highlight on image</span>
                </motion.div>
              </div>

              {/* Product Cards Grid */}
              {post.tags && post.tags.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {post.tags.map((tag, idx) => (
                    <ImpressiveProductCard
                      key={tag.id}
                      tag={tag}
                      index={idx}
                      isHighlighted={activeTagId === tag.id}
                      onHover={() => setHoveredProductId(tag.id)}
                      onLeave={() => setHoveredProductId(null)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/50 rounded-2xl">
                  <ShoppingBag className="w-12 h-12 text-brand-primary/30 mx-auto mb-4" />
                  <p className="text-brand-secondary">
                    No products tagged in this look
                  </p>
                </div>
              )}

              {/* Call to action at bottom */}
              {post.tags && post.tags.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 p-6 bg-gradient-to-br from-brand-light/50 to-white rounded-2xl border border-brand-light/30"
                >
                  <div className="flex flex-col items-start md:flex-row md:items-center gap-4">
                    <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-brand-dark">
                        Love this style?
                      </h3>
                      <p className="text-sm text-brand-secondary">
                        Save this look to your favorites and get notified about
                        similar spaces
                      </p>
                    </div>
                    <button className="w-full md:w-fit px-5 py-2.5 gradient-primary text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-shadow">
                      Save Look
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer (with mobile bottom nav padding) */}
      <footer className="relative z-10 border-t border-brand-light/30 bg-white/50 backdrop-blur-sm py-3 sm:py-4 px-4 sm:px-6 pb-24 md:pb-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <Logo size="xs" />
          <span className="text-[10px] sm:text-xs text-slate-400">
            © 2025 SpaceShare. All rights reserved.
          </span>
        </div>
      </footer>

      {/* Image Lightbox Modal */}
      <ImageLightbox
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        imageUrl={post.image_url}
        imageAlt={post.title || "Post image"}
        tags={post.tags}
        activeTagId={activeTagId}
        onTagHover={setHoveredTagId}
        onTagLeave={() => setHoveredTagId(null)}
      />

      {/* Story Drawer */}
      <StoryDrawer
        isOpen={isStoryDrawerOpen}
        onClose={closeStoryDrawer}
        title={post.title}
        description={post.description}
        authorName={post.author_name}
        category={post.category}
      />
    </div>
  );
}
