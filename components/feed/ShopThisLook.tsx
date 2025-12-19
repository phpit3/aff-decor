'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, ExternalLink } from 'lucide-react';
import type { ProductTag } from '@/lib/mock-data';
import { getCurrencySymbol } from '@/lib/mock-data';

interface ShopThisLookProps {
  tags: ProductTag[];
}

/**
 * Individual product card in the Shop This Look grid
 */
function ProductCard({ tag, index }: { tag: ProductTag; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-sm border border-brand-light/30 overflow-hidden group"
    >
      {/* Product Image Placeholder */}
      <div className="aspect-square bg-gradient-to-br from-brand-light/40 to-brand-light/20 flex items-center justify-center relative overflow-hidden">
        <ShoppingBag className="w-12 h-12 text-brand-primary/30" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-brand-dark line-clamp-1 mb-1">
          {tag.product_name}
        </h3>

        {tag.price && (
          <p className="text-lg font-bold text-brand-primary">
            {getCurrencySymbol(tag.currency)}
            {tag.price.toFixed(2)}
          </p>
        )}

        {tag.description && (
          <p className="text-sm text-brand-secondary line-clamp-2 mt-2">
            {tag.description}
          </p>
        )}

        {/* Shop Now Button */}
        {tag.product_url && (
          <a
            href={tag.product_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 gradient-primary text-white rounded-xl font-medium text-sm hover:shadow-lg transition-all active:scale-95"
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
 * Shop This Look section - displays all tagged products in a grid
 */
export function ShopThisLook({ tags }: ShopThisLookProps) {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <section className="mt-8 sm:mt-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
          <ShoppingBag className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark">
            Shop this Look
          </h2>
          <p className="text-sm text-brand-secondary">
            {tags.length} product{tags.length !== 1 ? 's' : ''} featured in this space
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {tags.map((tag, idx) => (
          <ProductCard key={tag.id} tag={tag} index={idx} />
        ))}
      </div>
    </section>
  );
}
