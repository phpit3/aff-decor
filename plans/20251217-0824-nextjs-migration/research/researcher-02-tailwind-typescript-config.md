# Research Report: Tailwind CSS & TypeScript Configuration for Next.js 14+

**Date**: 2025-12-17
**Status**: Complete
**Research Phase**: Configuration & Setup Analysis

---

## Executive Summary

Next.js 14+ with Tailwind CSS v3 requires minimal configuration. Key differences from Vite: PostCSS setup via `postcss.config.mjs`, explicit content paths in `tailwind.config.js`, and global imports in `app/layout.tsx`. TypeScript support is automatic with recommended strict mode enabled. The `tailwindcss-animate` plugin works out-of-the-box with Tailwind v3; future Tailwind v4 requires switching to `tw-animate-css`.

---

## 1. Configuration Files Overview

### `tailwind.config.js`
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}
```

### `postcss.config.mjs`
```javascript
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
export default config;
```

### `app/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### `tsconfig.json` (Next.js 14 Recommended)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "allowJs": true,
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "incremental": true,
    "plugins": [
      { "name": "next" }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 2. Key Differences from Vite Setup

| Aspect | Vite | Next.js 14 |
|--------|------|-----------|
| PostCSS | `postcss.config.js` (no @tailwindcss/postcss) | `postcss.config.mjs` with `@tailwindcss/postcss` |
| Content Paths | Can use broad globs | Must specify exact paths (perf critical) |
| Global CSS | Import in main.tsx | Import in `app/layout.tsx` |
| TypeScript Plugin | Standard TS | Includes custom Next.js plugin |
| Incremental Build | Manual config | Automatic with incremental flag |

---

## 3. Dependencies

**Install command:**
```bash
npm install -D tailwindcss postcss @tailwindcss/postcss tailwindcss-animate
```

**Package.json entries (minimal):**
```json
{
  "devDependencies": {
    "tailwindcss": "^3.4.x",
    "postcss": "^8.x",
    "@tailwindcss/postcss": "^4.x (or ^3.x for v3)",
    "tailwindcss-animate": "^1.x",
    "typescript": "^5.x",
    "@types/node": "^20.x",
    "@types/react": "^18.x"
  }
}
```

---

## 4. TypeScript Configuration Specifics

**Critical settings for Next.js 14:**
- `moduleResolution: "bundler"` - Next.js default, enables path aliases
- `jsx: "preserve"` - Required for RSC (React Server Components)
- `incremental: true` - Speeds up type-checking in large projects
- `plugins: [{ "name": "next" }]` - Enables advanced type-checking
- `strict: true` - Recommended for robust type system
- `.next/types/**/*.ts` in include - Captures auto-generated types

**Path aliases (recommended):**
```json
{
  "baseUrl": ".",
  "paths": {
    "@/*": ["./*"],
    "@/components/*": ["./components/*"],
    "@/app/*": ["./app/*"],
    "@/lib/*": ["./lib/*"]
  }
}
```

---

## 5. Global CSS Import Pattern

**In `app/layout.tsx`:**
```typescript
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'My App',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

**Critical**: Global CSS can only be imported in root layout with App Router.

---

## 6. tailwindcss-animate Plugin

**Current Status (Tailwind v3 + Next.js 14):**
- Works without issues
- Add to `tailwind.config.js` plugins array
- No additional configuration needed

**Future Migration (Tailwind v4):**
- Deprecated in favor of `tw-animate-css`
- Update: `npm uninstall tailwindcss-animate && npm install -D tw-animate-css`
- Remove from plugins, add `@import "tw-animate-css"` to globals.css

---

## 7. next.config.js Settings for Tailwind

**Minimal configuration:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tailwind works by default, no special config needed
  // Optional: CSS chunking control
  cssChunking: 'auto',
}

module.exports = nextConfig
```

**No special flags required** - Tailwind integrates natively. CSS is:
- Auto-purged in production
- Code-split to minimal per-route CSS
- Hot-reloaded in development

---

## 8. Migration Checklist

- [ ] Install dependencies with PostCSS v8+
- [ ] Use `postcss.config.mjs` (not `.js`)
- [ ] Specify explicit content paths (avoid broad globs)
- [ ] Import globals.css only in root layout
- [ ] Enable `incremental: true` in tsconfig
- [ ] Add Next.js TypeScript plugin
- [ ] Verify path aliases in tsconfig
- [ ] Test RSC compatibility with Server Components
- [ ] Plan v4 migration strategy (tw-animate-css prep)

---

## 9. Common Pitfalls

1. **Missing content paths** → Styles don't work. Double-check all component directories
2. **Global CSS in multiple layouts** → CSS duplication. Import only in root
3. **Using old @tailwindcss/postcss v3 with Tailwind v4** → Build breaks. Match versions
4. **Broad globs in content** → Slow builds. Use specific paths like `./app/**/*.{js,ts,jsx,tsx,mdx}`
5. **postcss.config.js instead of .mjs** → Import errors. Use `.mjs` for ESM

---

## Sources & References

### Official Documentation
- [Tailwind CSS with Next.js](https://tailwindcss.com/docs/guides/nextjs)
- [Next.js TypeScript Configuration](https://nextjs.org/docs/app/api-reference/config/typescript)
- [Next.js CSS Styling Guide](https://nextjs.org/docs/app/getting-started/css)
- [Next.js Tailwind CSS Styling](https://nextjs.org/docs/14/app/building-your-application/styling/tailwind-css)

### Technical Resources
- [Next.js and Tailwind CSS 2025 Setup Guide](https://codeparrot.ai/blogs/nextjs-and-tailwind-css-2025-guide-setup-tips-and-best-practices)
- [Tailwind Animations Tutorial](https://prismic.io/blog/tailwind-animations)
- [Recommended tsconfig Settings for Next.js 14](https://bishtbytes.com/article/recommended-tsconfig-settings-for-nextjs-14/)
- [shadcn/ui Tailwind v4 Migration](https://ui.shadcn.com/docs/tailwind-v4)

---

## Unresolved Questions

- **Tailwind v4 release timeline**: When should project switch from v3 to v4?
- **tw-animate-css feature parity**: Does it have all features of tailwindcss-animate?
- **CSS chunking behavior**: Exact thresholds for code-splitting in production?
