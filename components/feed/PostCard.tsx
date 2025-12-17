import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";

interface ProductTag {
  id: string;
  x: number;
  y: number;
  product_name: string;
  price?: number;
  currency?: string;
  description?: string;
  product_url?: string;
}

interface Post {
  id: string;
  title?: string;
  description?: string;
  image_url: string;
  author_name?: string;
  category?: string;
  likes?: number;
  views?: number;
  tags?: ProductTag[];
}

interface PostCardProps {
  post: Post;
  onLike?: (postId: string, liked: boolean) => void;
}

const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  CAD: "C$",
  AUD: "A$",
};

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
              <p className="text-lg font-bold text-indigo-600">
                {tag.currency ? currencySymbols[tag.currency] || "$" : "$"}
                {tag.price.toFixed(2)}
              </p>
            )}
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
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
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-10">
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

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike?.(post.id, !isLiked);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer overflow-hidden rounded-2xl"
      style={{
        breakInside: "avoid",
        marginBottom: "1.5rem",
      }}
    >
      {/* Main Image */}
      <div className="relative overflow-hidden bg-slate-900">
        <motion.img
          src={post.image_url}
          alt={post.title || "Post"}
          className="w-full h-auto object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
        />

        {/* Product Tags */}
        <AnimatePresence>
          {post.tags?.map((tag, idx) => (
            <HoverCard key={tag.id || idx} openDelay={100}>
              <HoverCardTrigger asChild>
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: isHovered ? 1 : 0,
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{
                    delay: isHovered ? idx * 0.05 : 0,
                    duration: 0.2,
                    type: "spring",
                    stiffness: 300,
                  }}
                  whileHover={{ scale: 1.3 }}
                  onMouseEnter={() => setHoveredTag(tag.id)}
                  onMouseLeave={() => setHoveredTag(null)}
                  className={cn(
                    "absolute w-11 h-11 -ml-5.5 -mt-5.5 rounded-full flex items-center justify-center",
                    "transition-all duration-200 shadow-2xl backdrop-blur-md border-2",
                    hoveredTag === tag.id
                      ? "bg-white border-white scale-125"
                      : "bg-white/30 border-white/50 hover:bg-white/50"
                  )}
                  style={{
                    left: `${tag.x}%`,
                    top: `${tag.y}%`,
                  }}
                >
                  <ShoppingBag
                    className={cn(
                      "w-5 h-5 transition-colors",
                      hoveredTag === tag.id ? "text-indigo-600" : "text-white"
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

        {/* Content Overlay */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-6 text-white"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Author & Category */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xs font-bold border border-white/30">
              {post.author_name?.charAt(0) || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {post.author_name || "Anonymous"}
              </p>
            </div>
            {post.tags && post.tags.length > 0 && (
              <motion.div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.3)",
                }}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold">
                  {post.tags.length}
                </span>
              </motion.div>
            )}
          </div>

          {/* Title */}
          {post.title && (
            <h3 className="text-xl font-bold mb-2 leading-tight drop-shadow-lg">
              {post.title}
            </h3>
          )}

          {/* Description */}
          <AnimatePresence>
            {isHovered && post.description && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="text-sm text-white/90 leading-relaxed line-clamp-2 mb-3"
              >
                {post.description}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={handleLike}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors",
                isLiked ? "text-red-400" : "text-white/80 hover:text-white"
              )}
            >
              <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
              <span>{(post.likes || 0) + (isLiked ? 1 : 0)}</span>
            </motion.button>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <Sparkles className="w-4 h-4" />
              <span>{post.views || 0}</span>
            </div>
          </div>
        </motion.div>

        {/* Top Right Badge */}
        {post.category && (
          <div className="absolute top-4 right-4">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wide"
            >
              {post.category.replace(/_/g, " ")}
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
