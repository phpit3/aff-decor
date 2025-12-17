# Phase 1: Project Setup

**Parent Plan**: [plan.md](./plan.md)
**Date**: 2025-12-17
**Priority**: Critical
**Status**: Pending
**Dependencies**: None

---

## Overview

Initialize Next.js 14+ alongside existing Vite setup, update package.json, and configure Next.js-specific files. Safe to do without breaking current dev workflow.

---

## Key Insights

- Can install Next.js deps without removing Vite (parallel dev possible)
- Next.js auto-generates next-env.d.ts on first run
- Keep `"type": "module"` in package.json - Next.js supports ESM

---

## Requirements

- Install Next.js 14+ and required deps
- Create next.config.mjs
- Update tsconfig.json for Next.js
- Create postcss.config.mjs (ESM format required)

---

## Related Files

- `/Users/phucvuong/Desktop/gocdecor/package.json`
- `/Users/phucvuong/Desktop/gocdecor/tsconfig.json`
- `/Users/phucvuong/Desktop/gocdecor/postcss.config.js`

---

## Implementation Steps

### Step 1: Install Dependencies

```bash
# Install Next.js and related deps
npm install next@latest @types/node

# Note: Keep existing deps, remove Vite-specific after migration complete
```

**New package.json (partial)**:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "dev:vite": "vite",
    "build:vite": "tsc -b && vite build"
  },
  "dependencies": {
    "next": "^14.2.x",
    "@headlessui/react": "^2.2.9",
    "lucide-react": "^0.561.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-modal-sheet": "^5.2.1",
    "react-zoom-pan-pinch": "^3.7.0",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "@types/node": "^20.x",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.15.0",
    "eslint-config-next": "^14.2.x",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "typescript": "~5.6.2"
  }
}
```

**Remove after migration verified**:
- `react-router-dom`
- `@vitejs/plugin-react`
- `vite`
- `eslint-plugin-react-refresh`

### Step 2: Create next.config.mjs

```javascript
// /Users/phucvuong/Desktop/gocdecor/next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode for React 18
  reactStrictMode: true,

  // No special image config needed (using base64 from localStorage)
  images: {
    unoptimized: true, // Base64 images don't need optimization
  },
};

export default nextConfig;
```

### Step 3: Update tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      { "name": "next" }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

**Key Changes from Vite tsconfig**:
- `jsx`: "react-jsx" -> "preserve" (Next.js handles JSX)
- Added `plugins: [{ "name": "next" }]`
- Added `incremental: true`
- Added path aliases with `@/*`
- Updated include to have `.next/types/**/*.ts`

### Step 4: Create postcss.config.mjs

```javascript
// /Users/phucvuong/Desktop/gocdecor/postcss.config.mjs
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

**Note**: Delete old `postcss.config.js` after creating `.mjs`

### Step 5: Create .gitignore additions

Add to `.gitignore`:
```
# Next.js
.next/
out/
next-env.d.ts
```

---

## Todo List

- [ ] Run `npm install next@latest @types/node`
- [ ] Update package.json scripts
- [ ] Create `next.config.mjs`
- [ ] Update `tsconfig.json` for Next.js
- [ ] Create `postcss.config.mjs` (replace .js)
- [ ] Update `.gitignore` with Next.js entries
- [ ] Verify `npm run dev` doesn't error on missing app/ (expected)

---

## Success Criteria

- [ ] Next.js installed in node_modules
- [ ] `npx next --version` returns 14.x
- [ ] tsconfig.json valid (no TS errors in editor)
- [ ] postcss.config.mjs exists and is valid ESM

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Vite and Next.js conflict | Keep both script aliases, test separately |
| TypeScript plugin conflict | Next.js plugin is additive, not replacing |

---

## Notes

- Keep Vite config until Phase 6 complete (fallback)
- react-router-dom removal happens in Phase 3
