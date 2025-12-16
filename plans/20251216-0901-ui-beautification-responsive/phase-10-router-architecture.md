# Phase 10: Router-Based Architecture

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-16
**Priority**: High
**Status**: Completed
**Review**: Passed

## Overview

Refactor App.tsx by extracting current content into a router-based architecture using React Router v6. App.tsx becomes the main router entry point.

## Key Insights

- Current App.tsx is 167 lines with all page logic embedded
- No routing infrastructure exists - single-page application
- Clean separation: hooks, components, utils already modular
- Simple refactor: extract JSX + handlers to HomePage

## Requirements

1. Install `react-router-dom` v6+
2. Create `src/pages/` directory for page components
3. Extract current App.tsx content to `HomePage.tsx`
4. Transform App.tsx to router entry point
5. Maintain all existing functionality unchanged

## Architecture

```
src/
├── App.tsx                 # Router entry point (BrowserRouter + Routes)
├── pages/
│   ├── index.ts           # Page exports barrel
│   └── HomePage.tsx       # Current App.tsx content (image tagging UI)
├── components/            # Unchanged
├── hooks/                 # Unchanged
├── utils/                 # Unchanged
└── types/                 # Unchanged
```

### Route Structure

| Path | Component | Description |
|------|-----------|-------------|
| `/` | HomePage | Image tagging UI (current functionality) |

### App.tsx (After Refactor)

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### HomePage.tsx Structure

```tsx
// All current App.tsx imports
import { useCallback } from "react";
import { useImageTags } from "../hooks/useImageTags";
// ... other imports with adjusted paths

// FeatureCard component (move here)
function FeatureCard({ ... }) { ... }

// Main page component
export function HomePage() {
  // All current useImageTags() and handlers
  // Return current JSX (div.min-h-screen wrapper)
}
```

## Related Code Files

| File | Action | Description |
|------|--------|-------------|
| `package.json` | MODIFY | Add react-router-dom dependency |
| `src/App.tsx` | MODIFY | Transform to router entry |
| `src/pages/HomePage.tsx` | CREATE | Extract current App content |
| `src/pages/index.ts` | CREATE | Barrel export for pages |

## Implementation Steps

### Step 1: Install Dependency
```bash
npm install react-router-dom
```

### Step 2: Create Pages Directory
```bash
mkdir -p src/pages
```

### Step 3: Create HomePage.tsx
- Copy entire App.tsx content
- Update import paths (add `../` prefix)
- Rename `function App()` to `export function HomePage()`
- Remove `export default App`

### Step 4: Create pages/index.ts
```tsx
export { HomePage } from './HomePage';
```

### Step 5: Transform App.tsx
- Remove all current content
- Import BrowserRouter, Routes, Route from react-router-dom
- Import HomePage from ./pages
- Create minimal router structure
- Export default App

### Step 6: Build & Verify
```bash
npm run build
npm run dev  # Manual verification
```

## Todo List

- [ ] Install react-router-dom
- [ ] Create src/pages/ directory
- [ ] Create HomePage.tsx with extracted content
- [ ] Create pages/index.ts barrel
- [ ] Transform App.tsx to router
- [ ] Build and verify no errors
- [ ] Manual test all functionality

## Success Criteria

- [x] React Router v6 installed
- [ ] App.tsx is clean router entry (< 20 lines)
- [ ] HomePage.tsx contains all image tagging UI
- [ ] All existing functionality works unchanged
- [ ] No TypeScript errors
- [ ] Build passes
- [ ] Import/Export tags works
- [ ] Touch/click interactions work
- [ ] Responsive design preserved

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Import path errors | Medium | Low | Careful path updates, TypeScript catches |
| Missing exports | Low | Low | Barrel file ensures clean exports |
| Router conflicts | Low | Low | Simple route structure |

## Security Considerations

- No new security concerns - internal refactor only
- No external data handling changes
- No authentication/authorization changes

## Next Steps

After completion:
1. Add additional pages (About, Settings, etc.)
2. Implement shared Layout component
3. Add route guards if needed
4. Consider lazy loading for larger pages
