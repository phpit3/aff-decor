# Phase 02: Feed Detail Page Component

**Parent Plan**: [plan.md](./plan.md)
**Dependencies**: Phase 01 (Data & Types)
**Date**: 2025-12-19
**Priority**: High
**Status**: Pending
**Review Status**: Not Started

## Overview

Create the main Feed Detail page with hero image, interactive product tags, post info, and navigation. Must match existing page design patterns.

## Key Insights

- Use Toolbar component for header (same as FeedsPage, HotspotEditorPage)
- Hero image with tags similar to PostCard but larger/fuller
- Back button to return to /feeds
- Author info, likes/views displayed prominently
- Light footer matching other pages

## Requirements

1. Dynamic route at `/feeds/[id]`
2. Hero image with interactive product tags (hover reveals tooltip)
3. Post title, description, author, category
4. Like button with interaction
5. Views count
6. Back navigation
7. 404 handling for invalid IDs

## Architecture

```
app/
└── feeds/
    └── [id]/
        └── page.tsx          # Route handler

components/
└── FeedDetailPage.tsx        # Main detail page component
```

## Related Code Files

- `components/Toolbar.tsx` - Shared header (line 10-57)
- `components/FeedsPage.tsx` - Page structure reference
- `components/feed/PostCard.tsx` - Tag hover pattern (lines 49-91, 136-181)
- `lib/mock-data.ts` - getPostById (from Phase 01)

## Implementation Steps

### Step 1: Create app/feeds/[id]/page.tsx

```typescript
import { FeedDetailPage } from '@/components/FeedDetailPage';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <FeedDetailPage postId={id} />;
}
```

### Step 2: Create components/FeedDetailPage.tsx

Structure:
```
┌─────────────────────────────────────┐
│           Toolbar                   │
├─────────────────────────────────────┤
│  ← Back to Discover                 │
├─────────────────────────────────────┤
│                                     │
│         Hero Image                  │
│      (with product tags)            │
│                                     │
├─────────────────────────────────────┤
│  Author | Category | ♥ Likes | Views│
├─────────────────────────────────────┤
│  Title                              │
│  Description                        │
├─────────────────────────────────────┤
│  Shop This Look (Phase 03)          │
├─────────────────────────────────────┤
│           Footer                    │
└─────────────────────────────────────┘
```

Key sections:
- Toolbar (import existing)
- Back link with ArrowLeft icon
- Hero image container with absolute-positioned tags
- HoverCard for tag tooltips (reuse ProductTagPopover from PostCard)
- Post metadata row
- Title and description
- Placeholder for ShopThisLook
- Footer (matching FeedsPage)

### Step 3: Handle 404

```typescript
if (!post) {
  notFound(); // from next/navigation
}
```

## Todo List

- [ ] Create app/feeds/[id]/page.tsx route
- [ ] Create components/FeedDetailPage.tsx
- [ ] Implement hero image with tags
- [ ] Add post info section
- [ ] Add back navigation
- [ ] Handle 404 for invalid IDs
- [ ] Match styling to existing pages
- [ ] Test on mobile and desktop

## Success Criteria

- [ ] Page loads at /feeds/1, /feeds/2, etc.
- [ ] Hero image displays correctly
- [ ] Product tags show on hover
- [ ] Post info displayed
- [ ] Back button navigates to /feeds
- [ ] 404 for invalid post IDs
- [ ] Responsive layout works
- [ ] Build passes

## Risk Assessment

**Low Risk**: Following established patterns.

## Security Considerations

- Validate post ID parameter
- Use noopener noreferrer on external links

## Next Steps

→ Phase 03: Shop This Look Section
