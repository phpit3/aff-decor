'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Package } from 'lucide-react';
import FilterBar from '@/components/feed/FilterBar';
import PostCard from '@/components/feed/PostCard';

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Discover & Shop
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Home Feed
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore beautifully curated spaces and discover products you love
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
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
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No posts yet
            </h3>
            <p className="text-slate-600 mb-6">
              {selectedCategory === 'all'
                ? 'Be the first to share your space!'
                : 'No posts in this category yet'}
            </p>
          </motion.div>
        ) : (
          <div
            className="columns-1 md:columns-2 lg:columns-3 gap-6"
            style={{ columnGap: '1.5rem' }}
          >
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} onLike={handleLike} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
