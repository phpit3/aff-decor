# Phase 01: Project Setup

## Context
- **Parent**: [plan.md](./plan.md)
- **Dependencies**: Node.js 18+, npm/pnpm
- **Docs**: docs/code-standards.md

## Overview
- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Complexity**: Simple
- **Estimated Time**: 1 hour

## Requirements
- Initialize React + TypeScript project with Vite
- Configure Tailwind CSS for styling
- Set up project structure
- Configure TypeScript strict mode

## Architecture

```
gocdecor/
├── src/
│   ├── components/          # React components
│   ├── hooks/               # Custom hooks
│   ├── types/               # TypeScript types
│   ├── utils/               # Helper functions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css            # Tailwind imports
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Implementation Steps

1. **Initialize Vite project**
   ```bash
   npm create vite@latest . -- --template react-ts
   ```

2. **Install dependencies**
   ```bash
   npm install
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

3. **Configure Tailwind** (`tailwind.config.js`)
   ```javascript
   export default {
     content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
     theme: { extend: {} },
     plugins: [],
   }
   ```

4. **Set up CSS** (`src/index.css`)
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

5. **Create directory structure**
   - `src/components/`
   - `src/hooks/`
   - `src/types/`
   - `src/utils/`

6. **Create base types** (`src/types/index.ts`)
   ```typescript
   export interface ImageTag {
     id: string;
     x: number;
     y: number;
     label: string;
     createdAt: number;
   }

   export interface TaggedImage {
     id: string;
     src: string;
     tags: ImageTag[];
   }
   ```

## Files to Create

| File | Purpose |
|------|---------|
| `src/types/index.ts` | TypeScript interfaces |
| `src/utils/storage.ts` | localStorage helpers (placeholder) |
| `tailwind.config.js` | Tailwind configuration |

## Success Criteria

- [ ] `npm run dev` starts dev server without errors
- [ ] Tailwind CSS classes work in components
- [ ] TypeScript compiles without errors
- [ ] Project structure matches architecture

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Version conflicts | Use latest stable versions |
| TypeScript config issues | Use Vite's default tsconfig |

## Next Phase
[Phase 02: Core Features](./phase-02-core-features.md)
