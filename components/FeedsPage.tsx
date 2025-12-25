"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Package, Camera } from "lucide-react";
import FilterBar from "@/components/feed/FilterBar";
import PostCard from "@/components/feed/PostCard";
import { Toolbar } from "@/components/Toolbar";
import { MOCK_POSTS } from "@/lib/mock-data";
import { Logo } from "./ui/logo";

export function FeedsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [posts, setPosts] = useState(MOCK_POSTS);

  const handleLike = (postId: string, liked: boolean) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, likes: (post.likes || 0) + (liked ? 1 : -1) }
          : post
      )
    );
  };

  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen relative bg-white">
      {/* Decorative Grid Pattern & Gradient Orbs*/}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-brand-light/30 via-brand-accent/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Sticky header - same as Hotspot page */}
      <Toolbar />

      {/* Main Content */}
      <div className="relative flex-1 z-10">
        <div className="relative max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Header - matching HomePage style */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 sm:mb-12"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-brand-light/20 rounded-full border border-brand-primary/30 backdrop-blur-sm mb-4">
              <Compass className="w-4 h-4 text-brand-primary" />
              <span className="text-brand-primary font-medium text-xs sm:text-sm">
                Discover Spaces
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark mb-3 sm:mb-4">
              Explore{" "}
              <span className="gradient-text-primary">Decor Inspiration</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-brand-secondary max-w-2xl mx-auto">
              Browse beautifully curated spaces from our community. Discover
              products you love and shop the look instantly.
            </p>
          </motion.div>

          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 sm:mb-10"
          >
            <FilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </motion.div>

          {/* Posts Grid - Masonry Style */}
          {filteredPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 sm:py-20"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-light/30 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Package className="w-8 h-8 sm:w-10 sm:h-10 text-brand-primary/50" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-brand-dark mb-2">
                No posts yet
              </h3>
              <p className="text-brand-secondary text-sm sm:text-base mb-6">
                {selectedCategory === "all"
                  ? "Be the first to share your space!"
                  : "No posts in this category yet"}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6"
              style={{ columnGap: "1.5rem" }}
            >
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <PostCard key={post.id} post={post} onLike={handleLike} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Footer - matching Hotspot page style (with mobile bottom nav padding) */}
      <footer className="relative z-10 border-t border-brand-light/30 bg-white/50 backdrop-blur-sm py-3 sm:py-4 px-4 sm:px-6 pb-24 md:pb-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          {/* Logo + Brand */}
          <Logo size="xs" />

          {/* Copyright */}
          <span className="text-[10px] sm:text-xs text-slate-400">
            © 2025 SpaceShare. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
