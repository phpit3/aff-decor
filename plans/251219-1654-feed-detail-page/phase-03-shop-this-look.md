# Phase 03: Shop This Look Section

**Parent Plan**: [plan.md](./plan.md)
**Dependencies**: Phase 01, Phase 02
**Date**: 2025-12-19
**Priority**: High
**Status**: Pending
**Review Status**: Not Started

## Overview

Create the "Shop this Look" section - a grid of product cards for all tagged items in the post. Each card shows product details with a "Shop Now" CTA button.

## Key Insights

- Display all products from post.tags array
- Card-based grid layout (2 cols mobile, 3 cols desktop)
- Each card shows: product image placeholder, name, price, description
- "Shop Now" button links to product_url
- Section has distinctive header with shopping bag icon

## Requirements

1. Section header: "Shop this Look" with icon
2. Product grid responsive: 2 cols → 3 cols
3. Product card contains:
   - Product thumbnail (or placeholder icon)
   - Product name
   - Price with currency symbol
   - Brief description
   - "Shop Now" button
4. Animations on card hover
5. Empty state if no tags

## Architecture

```
components/
└── feed/
    └── ShopThisLook.tsx      # Product grid section
```

## Related Code Files

- `components/feed/PostCard.tsx` - ProductTagPopover pattern (lines 49-91)
- `components/FeedDetailPage.tsx` - Parent component (Phase 02)
- `lib/mock-data.ts` - ProductTag type

## Implementation Steps

### Step 1: Create components/feed/ShopThisLook.tsx

```typescript
'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, ExternalLink } from 'lucide-react';
import type { ProductTag } from '@/lib/mock-data';

interface ShopThisLookProps {
  tags: ProductTag[];
}

export function ShopThisLook({ tags }: ShopThisLookProps) {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <section className="mt-8 sm:mt-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-brand-dark">
            Shop this Look
          </h2>
          <p className="text-sm text-brand-secondary">
            {tags.length} product{tags.length !== 1 ? 's' : ''} featured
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
```

### Step 2: ProductCard Component

```typescript
function ProductCard({ tag, index }: { tag: ProductTag; index: number }) {
  const currencySymbol = getCurrencySymbol(tag.currency);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-sm border border-brand-light/30 overflow-hidden group"
    >
      {/* Product Image Placeholder */}
      <div className="aspect-square bg-brand-light/20 flex items-center justify-center">
        <ShoppingBag className="w-12 h-12 text-brand-primary/30" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-brand-dark line-clamp-1">
          {tag.product_name}
        </h3>

        {tag.price && (
          <p className="text-lg font-bold text-brand-primary mt-1">
            {currencySymbol}{tag.price.toFixed(2)}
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
            className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 gradient-primary text-white rounded-xl font-medium text-sm hover:shadow-lg transition-shadow"
          >
            <span>Shop Now</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
```

### Step 3: Currency Helper

```typescript
const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  VND: '₫',
  JPY: '¥',
};

function getCurrencySymbol(currency?: string): string {
  return currency ? currencySymbols[currency] || '$' : '$';
}
```

### Step 4: Integrate in FeedDetailPage

```typescript
import { ShopThisLook } from '@/components/feed/ShopThisLook';

// In component JSX:
{post.tags && <ShopThisLook tags={post.tags} />}
```

## Todo List

- [ ] Create components/feed/ShopThisLook.tsx
- [ ] Implement ProductCard sub-component
- [ ] Add currency symbol helper
- [ ] Integrate in FeedDetailPage.tsx
- [ ] Add hover animations
- [ ] Test responsive grid
- [ ] Test empty state (no tags)

## Success Criteria

- [ ] Section displays when tags exist
- [ ] Hidden when no tags
- [ ] 2-column grid on mobile, 3 on desktop
- [ ] Product cards show all info
- [ ] Shop Now buttons work
- [ ] Animations smooth
- [ ] Build passes

## Risk Assessment

**Low Risk**: Simple component with clear requirements.

## Security Considerations

- External links use noopener noreferrer
- No user input processing

## Next Steps

After Phase 03:
- Add Link from PostCard to detail page
- Test full flow
- Consider future: real product images, API integration
