# Phase 6: Testing and Verification

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: Critical
**Status**: Pending
**Dependencies**: [Phase 5](./phase-05-styling-config.md)

---

## Overview

Comprehensive testing of migrated application. Verify all routes, functionality, and build process. Clean up obsolete files after verification passes.

---

## Key Insights

- Test in dev mode first, then production build
- localStorage functionality critical for hotspot editor
- Mobile testing essential (pinch-zoom, touch events)
- Build must succeed for deployment

---

## Requirements

- All routes render without errors
- All user interactions work correctly
- Production build succeeds
- No console errors or warnings
- Performance comparable to Vite version

---

## Test Checklist

### 1. Development Server Tests

```bash
npm run dev
```

**Route Tests**:
| Route | Expected | Pass? |
|-------|----------|-------|
| `http://localhost:3000` | HomePage renders | [ ] |
| `http://localhost:3000/hotspot` | HotspotEditorPage renders | [ ] |
| `http://localhost:3000/unknown` | 404 page | [ ] |

**HomePage Functional Tests**:
| Test | Steps | Expected | Pass? |
|------|-------|----------|-------|
| Hero animations | Load page | Badge, heading, subheading animate in | [ ] |
| Scroll animations | Scroll down | Sections animate on scroll | [ ] |
| Navigation | Click nav links | Smooth scroll to sections | [ ] |
| CTA button | Click "Start Sharing Now" | Navigate to /hotspot | [ ] |
| Hover states | Hover cards | Card elevates, icon rotates | [ ] |

**HotspotEditorPage Functional Tests**:
| Test | Steps | Expected | Pass? |
|------|-------|----------|-------|
| Empty state | Load page | Upload prompt visible | [ ] |
| Image upload | Click upload, select image | Image displays | [ ] |
| Add tag | Click on image | Red pending marker appears | [ ] |
| Save tag | Enter label, submit | Teal marker saved | [ ] |
| Edit tag | Click marker, edit | Form populated, saves changes | [ ] |
| Delete tag | Click delete on marker | Marker removed | [ ] |
| Zoom | Use zoom controls | Image zooms in/out | [ ] |
| Export | Click export | JSON file downloads | [ ] |
| Import | Click import, select JSON | Data loads correctly | [ ] |
| Clear | Click clear, confirm | All data removed | [ ] |

**localStorage Tests**:
| Test | Steps | Expected | Pass? |
|------|-------|----------|-------|
| Persistence | Add tags, refresh | Tags still visible | [ ] |
| Clear storage | Click clear | localStorage empty | [ ] |

### 2. Mobile/Touch Tests

Test on mobile device or Chrome DevTools mobile emulation:

| Test | Steps | Expected | Pass? |
|------|-------|----------|-------|
| Responsive layout | Resize to mobile | Layout adapts | [ ] |
| Hamburger menu | Tap menu icon | Menu opens | [ ] |
| Pinch zoom | Pinch on image | Image zooms | [ ] |
| Tap to tag | Tap on image | Marker added | [ ] |
| Touch scroll | Swipe page | Page scrolls | [ ] |
| Modal sheet | Open tag form | Sheet slides up | [ ] |

### 3. Production Build Tests

```bash
npm run build
npm run start
```

**Build Output**:
| Check | Expected | Pass? |
|-------|----------|-------|
| Build completes | Exit code 0 | [ ] |
| No TypeScript errors | No TS errors | [ ] |
| No ESLint errors | No lint errors | [ ] |
| Output size reasonable | Similar to Vite | [ ] |

**Production Server Tests**:
| Test | Steps | Expected | Pass? |
|------|-------|----------|-------|
| All routes work | Navigate all pages | No errors | [ ] |
| Styles load | Check visual appearance | Same as dev | [ ] |
| Animations work | Trigger animations | Smooth playback | [ ] |
| Performance | Measure LCP | Under 2.5s | [ ] |

### 4. Console Error Check

Open DevTools Console during all tests:

| Check | Expected | Pass? |
|-------|----------|-------|
| No React errors | No red errors | [ ] |
| No hydration warnings | No warnings | [ ] |
| No 404 resources | No failed loads | [ ] |
| No CORS errors | No security errors | [ ] |

---

## Implementation Steps

### Step 1: Run development server

```bash
cd /Users/phucvuong/Desktop/gocdecor
npm run dev
```

Open http://localhost:3000 and run through all test cases above.

### Step 2: Test production build

```bash
npm run build
```

Check for errors in build output.

```bash
npm run start
```

Open http://localhost:3000 and verify production behavior.

### Step 3: Run Lighthouse audit

In Chrome DevTools:
1. Open Lighthouse tab
2. Run audit on both routes
3. Verify scores:
   - Performance: > 80
   - Accessibility: > 90
   - Best Practices: > 90
   - SEO: > 80

### Step 4: Clean up obsolete files

After all tests pass:

```bash
# Remove old Vite files
rm -rf src/
rm index.html
rm vite.config.ts
rm postcss.config.js  # If .mjs exists

# Remove Vite scripts from package.json
# Edit package.json to remove "dev:vite" and "build:vite"

# Remove unused dependencies
npm uninstall @vitejs/plugin-react vite eslint-plugin-react-refresh
```

### Step 5: Update package.json final scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

### Step 6: Final verification

```bash
# Clean install
rm -rf node_modules
rm package-lock.json
npm install

# Verify builds
npm run build
npm run start
```

---

## Rollback Plan

If critical issues found:

1. **Git reset**: `git checkout -- .` to restore pre-migration state
2. **Vite fallback**: If kept, use `npm run dev:vite`
3. **Branch strategy**: Create migration branch, only merge after tests pass

---

## Todo List

- [ ] Run `npm run dev`
- [ ] Test HomePage route (/)
  - [ ] Verify animations
  - [ ] Test navigation
  - [ ] Check responsive design
- [ ] Test HotspotEditorPage route (/hotspot)
  - [ ] Upload image
  - [ ] Add/edit/delete tags
  - [ ] Verify localStorage persistence
  - [ ] Test zoom functionality
  - [ ] Test export/import
- [ ] Test mobile functionality
  - [ ] Responsive layout
  - [ ] Pinch zoom
  - [ ] Touch events
- [ ] Run `npm run build`
- [ ] Run `npm run start`
- [ ] Verify production build works
- [ ] Run Lighthouse audit
- [ ] Delete src/ directory
- [ ] Delete Vite config files
- [ ] Remove Vite dependencies
- [ ] Update package.json scripts
- [ ] Final clean install test

---

## Success Criteria

- [ ] All route tests pass
- [ ] All functional tests pass
- [ ] All mobile tests pass
- [ ] Production build succeeds
- [ ] No console errors
- [ ] Lighthouse Performance > 80
- [ ] Clean install builds successfully
- [ ] All obsolete files removed

---

## Risk Assessment

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Test failure | Medium | Fix issues, re-test |
| Build failure | Low | Check error messages, fix |
| Performance regression | Low | Investigate, optimize |

---

## Notes

- Keep Git history clean - consider squashing migration commits
- Document any workarounds needed
- Update README.md with new scripts after migration complete
- Consider adding error.tsx and loading.tsx for better UX
