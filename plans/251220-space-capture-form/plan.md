# Space Capture Form Implementation Plan

**Created**: 2025-12-20
**Completed**: 2025-12-20
**Status**: Completed
**Priority**: High

## Overview

Add a form to capture space/post metadata (title, description, author, category) to the HotspotEditorPage workflow. This allows users to fully create a shoppable post with both product tags AND post information.

## Implementation Phases

| Phase | Name | Status | Files |
|-------|------|--------|-------|
| 01 | Create SpaceDetailsForm component | Completed | `components/SpaceDetailsForm.tsx` |
| 02 | Integrate form into HotspotEditorPage | Completed | `components/HotspotEditorPage.tsx` |
| 03 | Update export/import to include space data | Completed | `lib/export.ts` |

## What Was Built

### 1. SpaceDetailsForm Component (`components/SpaceDetailsForm.tsx`)
- Responsive form: drawer on desktop, bottom sheet on mobile
- Fields: Title (required), Description, Author Name, Category
- 7 category options with icons: Home Decor, Furniture, Lifestyle, Outdoor, Kitchen, Bedroom, Workspace
- Framer Motion animations
- ESC key to close
- Brand colors matching design system

### 2. HotspotEditorPage Integration (`components/HotspotEditorPage.tsx`)
- Added "Add Details" button in action bar
- Shows green "Edit Details" when details exist
- Space details preview card below action buttons
- Form opens as drawer/bottom sheet
- Details included in export

### 3. Export/Import v2.0 (`lib/export.ts`)
- New export format v2.0 with space details
- Backward compatible with v1.0 imports
- Smart filename using space title
- SpaceDetails interface exported for reuse

## UI Flow

```
1. User uploads image → Tags products
2. Clicks "Add Details" button
3. SpaceDetailsForm drawer opens
4. Fills title, description, category
5. Saves → Details preview appears
6. "Save" exports v2.0 JSON with space + image + tags
```

## Success Criteria

- [x] SpaceDetailsForm component created with validation
- [x] Form integrates seamlessly into HotspotEditorPage
- [x] Export includes space details
- [x] Import handles both v1 and v2 formats
- [x] Build passes with no errors
- [x] UI matches existing design system

## Files Changed

**Created:**
- `components/SpaceDetailsForm.tsx`

**Modified:**
- `components/HotspotEditorPage.tsx`
- `lib/export.ts`
