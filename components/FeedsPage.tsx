'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Package, Camera } from 'lucide-react';
import FilterBar from '@/components/feed/FilterBar';
import PostCard from '@/components/feed/PostCard';
import { Toolbar } from '@/components/Toolbar';

// Mock data for demo purposes
const MOCK_POSTS = [
  {
    id: '1',
    title: 'Minimalist Living Room',
    description: 'A calm and serene space with neutral tones and natural materials',
    image_url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    author_name: 'Sarah Chen',
    category: 'home_decor',
    likes: 234,
    views: 1250,
    tags: [
      { id: 't1', x: 30, y: 40, product_name: 'Linen Sofa', price: 1299, currency: 'USD', description: 'Premium Italian linen, down-filled cushions', product_url: '#' },
      { id: 't2', x: 65, y: 25, product_name: 'Pendant Light', price: 189, currency: 'USD', description: 'Handwoven rattan shade', product_url: '#' },
    ],
  },
  {
    id: '2',
    title: 'Scandinavian Bedroom',
    description: 'Clean lines and cozy textures for restful sleep',
    image_url: 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800',
    author_name: 'Erik Larsson',
    category: 'furniture',
    likes: 187,
    views: 890,
    tags: [
      { id: 't3', x: 50, y: 60, product_name: 'Platform Bed', price: 899, currency: 'USD', description: 'Solid oak frame with storage', product_url: '#' },
    ],
  },
  {
    id: '3',
    title: 'Urban Jungle Corner',
    description: 'Bringing nature indoors with lush greenery',
    image_url: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80',
    author_name: 'Maya Green',
    category: 'lifestyle',
    likes: 412,
    views: 2100,
    tags: [
      { id: 't4', x: 25, y: 50, product_name: 'Monstera Plant', price: 45, currency: 'USD', description: 'Healthy indoor plant, 2ft tall', product_url: '#' },
      { id: 't5', x: 70, y: 70, product_name: 'Terracotta Pot', price: 32, currency: 'USD', description: 'Hand-painted ceramic', product_url: '#' },
    ],
  },
  {
    id: '4',
    title: 'Modern Kitchen Setup',
    description: 'Functional design meets aesthetic appeal',
    image_url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800',
    author_name: 'James Cook',
    category: 'home_decor',
    likes: 156,
    views: 780,
    tags: [
      { id: 't6', x: 40, y: 35, product_name: 'Brass Faucet', price: 349, currency: 'USD', description: 'Brushed brass finish', product_url: '#' },
    ],
  },
  {
    id: '5',
    title: 'Cozy Reading Nook',
    description: 'The perfect spot for weekend reading sessions',
    image_url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
    author_name: 'Emma Watson',
    category: 'furniture',
    likes: 298,
    views: 1540,
    tags: [
      { id: 't7', x: 35, y: 55, product_name: 'Reading Chair', price: 599, currency: 'USD', description: 'Velvet upholstery, swivel base', product_url: '#' },
      { id: 't8', x: 80, y: 30, product_name: 'Floor Lamp', price: 129, currency: 'USD', description: 'Adjustable brass arm', product_url: '#' },
    ],
  },
  {
    id: '6',
    title: 'Outdoor Patio Design',
    description: 'Creating an outdoor oasis for relaxation',
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    author_name: 'David Kim',
    category: 'outdoor',
    likes: 223,
    views: 1120,
    tags: [
      { id: 't9', x: 45, y: 45, product_name: 'Teak Lounge Set', price: 1899, currency: 'USD', description: 'Weather-resistant teak wood', product_url: '#' },
    ],
  },
];

export function FeedsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState(MOCK_POSTS);

  const handleLike = (postId: string, liked: boolean) => {
    setPosts(prev => prev.map(post =>
      post.id === postId
        ? { ...post, likes: post.likes + (liked ? 1 : -1) }
        : post
    ));
  };

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="bg-gradient-enhanced">
      {/* Sticky header - same as Hotspot page */}
      <Toolbar />

      {/* Main Content */}
      <div className="flex-1">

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
              Explore <span className="gradient-text-primary">Decor Inspiration</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-brand-secondary max-w-2xl mx-auto">
              Browse beautifully curated spaces from our community. Discover products you love and shop the look instantly.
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
                {selectedCategory === 'all'
                  ? 'Be the first to share your space!'
                  : 'No posts in this category yet'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6"
              style={{ columnGap: '1.5rem' }}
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

      {/* Footer - matching Hotspot page style */}
      <footer className="border-t border-brand-light/30 bg-white/50 backdrop-blur-sm py-3 sm:py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          {/* Logo + Brand */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 gradient-primary rounded-md flex items-center justify-center">
              <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-brand-secondary">
              SpaceShare
            </span>
          </div>

          {/* Copyright */}
          <span className="text-[10px] sm:text-xs text-slate-400">
            © 2025 SpaceShare. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
