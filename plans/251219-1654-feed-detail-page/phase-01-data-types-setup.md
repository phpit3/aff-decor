# Phase 01: Data & Types Setup

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-19
**Priority**: High
**Status**: Pending
**Review Status**: Not Started

## Overview

Extract MOCK_POSTS data to shared module and define TypeScript types for feed posts. This enables data reuse between FeedsPage and FeedDetailPage.

## Key Insights

- MOCK_POSTS currently defined inline in FeedsPage.tsx (lines 11-93)
- ProductTag interface already exists in PostCard.tsx
- Post interface also in PostCard.tsx but needs export
- Need getPostById helper for detail page lookup

## Requirements

1. Create shared mock data module
2. Export Post and ProductTag types
3. Add getPostById utility function
4. Update FeedsPage to import from shared module

## Architecture

```
lib/
└── mock-data.ts        # Shared mock data + types + helpers
```

## Related Code Files

- `components/FeedsPage.tsx` - Source of MOCK_POSTS (lines 11-93)
- `components/feed/PostCard.tsx` - Post & ProductTag interfaces (lines 12-33)

## Implementation Steps

### Step 1: Create lib/mock-data.ts

```typescript
// Export types
export interface ProductTag {
  id: string;
  x: number;
  y: number;
  product_name: string;
  price?: number;
  currency?: string;
  description?: string;
  product_url?: string;
}

export interface Post {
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

export const MOCK_POSTS: Post[] = [
  // ... move data from FeedsPage.tsx
];

export function getPostById(id: string): Post | undefined {
  return MOCK_POSTS.find(post => post.id === id);
}
```

### Step 2: Update FeedsPage.tsx

- Remove inline MOCK_POSTS
- Import from `@/lib/mock-data`

### Step 3: Update PostCard.tsx

- Remove local interfaces
- Import types from `@/lib/mock-data`

## Todo List

- [ ] Create lib/mock-data.ts with types and data
- [ ] Add getPostById helper function
- [ ] Update FeedsPage.tsx imports
- [ ] Update PostCard.tsx imports
- [ ] Verify build passes

## Success Criteria

- [ ] Types exported from lib/mock-data.ts
- [ ] MOCK_POSTS accessible from shared module
- [ ] getPostById returns correct post or undefined
- [ ] FeedsPage still works after refactor
- [ ] No TypeScript errors

## Risk Assessment

**Low Risk**: Simple refactoring with no behavior change.

## Security Considerations

None - mock data only.

## Next Steps

→ Phase 02: Feed Detail Page Component
