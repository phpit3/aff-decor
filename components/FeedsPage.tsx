'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Package, Camera, Menu, X } from 'lucide-react';
import Link from 'next/link';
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation - matching HomePage style */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 gradient-primary rounded-lg flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold gradient-text-primary">
                SpaceShare
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/"
                className="text-brand-secondary hover:text-brand-primary transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/hotspot"
                className="text-brand-secondary hover:text-brand-primary transition-colors font-medium"
              >
                Create
              </Link>
              <Link
                href="/feeds"
                className="text-brand-primary font-medium"
              >
                Discover
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors touch-manipulation"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-100 pt-4 space-y-1">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <span className="font-medium">Home</span>
              </Link>
              <Link
                href="/hotspot"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-secondary hover:text-brand-primary hover:bg-brand-light/20 rounded-xl transition-all"
              >
                <span className="font-medium">Create</span>
              </Link>
              <Link
                href="/feeds"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-brand-primary bg-brand-light/20 rounded-xl"
              >
                <span className="font-medium">Discover</span>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 sm:pt-24">
        {/* Background decorative elements */}
        <div className="hidden sm:block absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-light/30 to-brand-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="hidden sm:block absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-brand-accent/20 to-brand-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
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

      {/* Footer - matching HomePage style */}
      <footer className="bg-brand-dark text-white py-8 px-4 sm:px-6 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">SpaceShare</span>
            </div>

            {/* Links */}
            <nav className="flex items-center gap-6 text-sm">
              <a href="#" className="text-brand-light/70 hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-brand-light/70 hover:text-white transition-colors">
                About
              </a>
              <a href="#" className="text-brand-light/70 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-brand-light/70 hover:text-white transition-colors">
                Terms
              </a>
            </nav>
          </div>

          {/* Copyright */}
          <div className="text-center text-brand-light/50 text-sm">
            © 2025 SpaceShare. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
