import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, ExternalLink, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { Post, ProductTag } from "@/lib/mock-data";
import { getCurrencySymbol } from "@/lib/mock-data";

interface PostCardProps {
  post: Post;
  onLike?: (postId: string, liked: boolean) => void;
}

const ProductTagPopover = ({ tag }: { tag: ProductTag }) => {
  return (
    <div className="w-72 p-0">
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h4 className="font-semibold text-slate-900 mb-1 leading-tight">
              {tag.product_name}
            </h4>
            {tag.price && (
              <p className="text-lg font-bold text-brand-primary">
                {getCurrencySymbol(tag.currency)}
                {tag.price.toFixed(2)}
              </p>
            )}
          </div>
          <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
            <ShoppingBag className="w-5 h-5 text-brand-primary" />
          </div>
        </div>

        {tag.description && (
          <p className="text-sm text-slate-600 leading-relaxed">
            {tag.description}
          </p>
        )}

        {tag.product_url && (
          <a
            href={tag.product_url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full gradient-primary hover:shadow-lg text-white rounded-xl h-10">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Product
            </Button>
          </a>
        )}
      </div>
    </div>
  );
};

export default function PostCard({ post, onLike }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike?.(post.id, !isLiked);
  };

  return (
    <Link href={`/feeds/${post.id}`}>
      <motion.article
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ y: -4 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-300"
        style={{
          breakInside: "avoid",
          marginBottom: "1.5rem",
        }}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <motion.img
            src={post.image_url}
            alt={post.title || "Post"}
            className="w-full h-auto object-cover"
            animate={{ scale: isHovered ? 1.03 : 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />

          {/* Subtle gradient - only at bottom for readability, much lighter */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
              />
            )}
          </AnimatePresence>

          {/* Product Tags - Only visible on hover */}
          <AnimatePresence>
            {isHovered &&
              post.tags?.map((tag, idx) => (
                <HoverCard key={tag.id || idx} openDelay={100}>
                  <HoverCardTrigger asChild>
                    <motion.button
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        delay: idx * 0.05,
                        duration: 0.2,
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      whileHover={{ scale: 1.2 }}
                      onMouseEnter={() => setHoveredTag(tag.id)}
                      onMouseLeave={() => setHoveredTag(null)}
                      className={cn(
                        "absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center",
                        "transition-all duration-200 shadow-lg backdrop-blur-sm",
                        hoveredTag === tag.id
                          ? "bg-white border-2 border-brand-primary"
                          : "bg-white/90 border border-white/80"
                      )}
                      style={{
                        left: `${tag.x}%`,
                        top: `${tag.y}%`,
                      }}
                    >
                      <ShoppingBag
                        className={cn(
                          "w-4 h-4 transition-colors",
                          hoveredTag === tag.id
                            ? "text-brand-primary"
                            : "text-slate-700"
                        )}
                      />
                    </motion.button>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-auto p-0 border-0 shadow-2xl rounded-2xl overflow-hidden">
                    <ProductTagPopover tag={tag} />
                  </HoverCardContent>
                </HoverCard>
              ))}
          </AnimatePresence>

          {/* Minimal hover overlay with product count indicator */}
          <AnimatePresence>
            {isHovered && post.tags && post.tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm shadow-md"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-brand-primary" />
                <span className="text-xs font-semibold text-slate-700">
                  {post.tags.length} {post.tags.length === 1 ? "item" : "items"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Like button overlay - only on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={handleLike}
                whileTap={{ scale: 0.9 }}
                className={cn(
                  "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center",
                  "backdrop-blur-sm shadow-md transition-colors",
                  isLiked
                    ? "bg-red-500 text-white"
                    : "bg-white/95 text-slate-600 hover:text-red-500"
                )}
              >
                <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Content Below Image - Minimal */}
        <div className="px-3 py-2.5">
          {/* Title */}
          {post.title && (
            <h3 className="text-sm font-medium text-slate-800 leading-snug line-clamp-2">
              {post.title}
            </h3>
          )}

          {/* Description - Truncated with hint */}
          {post.description && (
            <p className="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-2">
              {post.description}
              <span className="text-brand-primary font-medium ml-1">
                ...more
              </span>
            </p>
          )}

          {/* Author & Stats Row - Very minimal */}
          <div className="flex items-center justify-between mt-1.5 text-[11px] text-slate-400">
            <span className="truncate">
              by {post.author_name || "Anonymous"}
            </span>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className="flex items-center gap-0.5">
                <Heart
                  className={cn(
                    "w-3 h-3",
                    isLiked && "fill-red-500 text-red-500"
                  )}
                />
                {(post.likes || 0) + (isLiked ? 1 : 0)}
              </span>
              <span className="flex items-center gap-0.5">
                <Eye className="w-3 h-3" />
                {post.views || 0}
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
