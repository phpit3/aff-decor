# Phase 09: Floating Pill-Shaped Header

## Context Links
- Parent plan: `./plan.md`
- Related: `./phase-02-responsive-toolbar.md`, `./phase-08-compact-header-on-scroll.md`
- Component: `/src/components/Toolbar.tsx`
- Styles: `/src/index.css`
- Reference: Screenshot showing floating pill navigation bar

## Overview
- **Date**: 2025-12-16
- **Priority**: High
- **Status**: Completed
- **Review**: Passed

**Description**: Transform the full-width sticky header into a floating pill-shaped navigation bar centered on the page with white background and shadow.

## Key Insights
- Current header: Full-width with teal gradient, ~72px height
- Target: Floating pill centered, white bg, soft shadow, ~56px height
- Must preserve all existing functionality (export, import, clear, new image)
- Compact mode on scroll should still work (just shrinks the pill)
- Mobile hamburger needs adaptation for pill shape

## Requirements

### Functional
- Floating pill container centered horizontally
- White background with subtle drop shadow
- Fully rounded corners (`rounded-full`)
- Top margin for floating effect (e.g., `mt-4`)
- Keep sticky positioning with `top-4` (offset from top)
- Preserve all action buttons/links

### Visual (from reference)
| Element | Style |
|---------|-------|
| Container | White bg, rounded-full, shadow-lg |
| Shadow | `shadow-lg` or custom soft shadow |
| Spacing | `px-6 py-3` inside pill |
| Max width | `max-w-3xl` or similar to constrain width |
| Logo | Keep existing teal logo icon |
| Nav links | Text links, gray color, no background |
| Accent link | One link in orange/coral (#F97316) |
| Notification | Bell icon with red badge (optional) |
| User avatar | Circular avatar (optional for now) |

### Non-Functional
- Performance: No change (already optimized)
- Accessibility: Preserve all ARIA labels
- Mobile: Pill shrinks, hamburger adapts

## Architecture

### Container Structure Change
```tsx
// BEFORE: Full-width header
<header className="header-gradient border-b sticky top-0 z-40">
  <div className="max-w-6xl mx-auto px-4">...</div>
</header>

// AFTER: Floating pill
<div className="sticky top-4 z-40 flex justify-center px-4">
  <header className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center gap-6">
    ...
  </header>
</div>
```

### CSS Classes to Add
```css
.header-pill {
  @apply bg-white rounded-full shadow-lg;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04);
}

.header-pill-compact {
  @apply py-2 px-4;
}
```

## Related Code Files

### Modify
| File | Action | Description |
|------|--------|-------------|
| `/src/components/Toolbar.tsx` | Modify | Restructure to pill layout |
| `/src/index.css` | Modify | Add `.header-pill` class |

### No Changes
- App.tsx (no layout changes needed)
- Other components unaffected

## Implementation Steps

### Step 1: Add CSS Classes
1. Add `.header-pill` class with white bg, rounded-full, shadow
2. Add `.header-pill-compact` for scroll state
3. Remove or update `.header-gradient` (no longer needed)

### Step 2: Restructure Header Container
1. Wrap header in centering container with `flex justify-center`
2. Change header to use `rounded-full` and constrained width
3. Update sticky positioning to `top-4` for floating effect
4. Remove border-b (no longer needed with pill shape)

### Step 3: Update Desktop Navigation
1. Convert buttons to cleaner text-link style
2. Add hover underline or color change
3. Keep icons minimal or remove labels for compact look
4. Tag count can be a small badge

### Step 4: Update Mobile Layout
1. Hamburger stays on left inside pill
2. Logo centered or left
3. Keep mobile drawer but update positioning
4. Drawer should appear below the floating pill

### Step 5: Integrate Compact Mode
1. On scroll, reduce padding (py-3 → py-2)
2. Shrink logo slightly
3. Maintain pill shape at all states

## Todo List
- [x] Add `.header-pill` and `.header-pill-compact` CSS classes
- [x] Restructure Toolbar.tsx with centering wrapper
- [x] Apply pill styling to header element
- [x] Update sticky positioning to `top-4`
- [x] Simplify desktop navigation to text links
- [x] Update mobile layout within pill
- [x] Ensure mobile drawer works below floating header
- [x] Test compact mode with new pill design
- [x] Test on various screen sizes

## Success Criteria
- Header appears as centered floating pill
- White background with soft shadow visible
- Pill maintains position when scrolling (sticky with offset)
- All buttons/actions remain functional
- Mobile hamburger works
- Compact mode shrinks pill appropriately
- No horizontal overflow on mobile

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Mobile drawer positioning | Medium | Test drawer below floating pill |
| Pill overflow on mobile | Low | Use responsive max-width |
| Shadow too heavy | Low | Use subtle shadow values |
| Compact mode conflict | Medium | Test scroll behavior |

## Security Considerations
- N/A - UI-only change, no data handling

## Next Steps
1. Implement CSS classes first
2. Restructure header container
3. Update navigation style
4. Test across devices
