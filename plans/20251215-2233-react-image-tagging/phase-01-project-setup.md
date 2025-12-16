# Phase 01: Project Setup

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: None (first phase)
- **Related Docs**: [Code Standards](../../docs/code-standards.md)

## Overview

- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Estimated Complexity**: Simple

## Requirements

1. Initialize React + TypeScript project with Vite
2. Install Konva.js and react-konva for canvas operations
3. Set up Tailwind CSS for styling
4. Configure ESLint and Prettier
5. Create base project structure

## Architecture

```
gocdecor/
├── src/
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles + Tailwind
├── public/              # Static assets
├── index.html           # HTML template
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .eslintrc.cjs
```

## Implementation Steps

1. **Create Vite project**
   ```bash
   npm create vite@latest . -- --template react-ts
   ```

2. **Install core dependencies**
   ```bash
   npm install konva react-konva
   npm install immer uuid
   ```

3. **Install Tailwind CSS**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

4. **Install dev dependencies**
   ```bash
   npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
   npm install -D prettier eslint-config-prettier
   ```

5. **Configure Tailwind** (tailwind.config.js)
   ```javascript
   export default {
     content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
     theme: { extend: {} },
     plugins: []
   }
   ```

6. **Configure TypeScript** (tsconfig.json paths)
   ```json
   {
     "compilerOptions": {
       "baseUrl": ".",
       "paths": { "@/*": ["src/*"] }
     }
   }
   ```

7. **Create directory structure**
   ```bash
   mkdir -p src/{components,hooks,types,utils}
   ```

8. **Create base type definitions** (src/types/annotation.ts)
   ```typescript
   export interface Point {
     x: number;
     y: number;
   }

   export interface Polygon {
     id: string;
     points: Point[];
     tag: string;
     color: string;
     closed: boolean;
   }

   export interface ImageAnnotation {
     id: string;
     imageUrl: string;
     imageName: string;
     width: number;
     height: number;
     polygons: Polygon[];
     createdAt: string;
     updatedAt: string;
   }
   ```

9. **Update index.css for Tailwind**
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

10. **Create minimal App.tsx scaffold**
    ```tsx
    function App() {
      return (
        <div className="min-h-screen bg-gray-100">
          <header className="bg-white shadow p-4">
            <h1 className="text-xl font-bold">Image Tagging Tool</h1>
          </header>
          <main className="p-4">
            {/* Components will be added in subsequent phases */}
          </main>
        </div>
      );
    }
    export default App;
    ```

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| package.json | Create | Project dependencies |
| tsconfig.json | Modify | Add path aliases |
| vite.config.ts | Modify | Add path resolution |
| tailwind.config.js | Create | Tailwind configuration |
| postcss.config.js | Create | PostCSS configuration |
| .eslintrc.cjs | Create | ESLint rules |
| src/types/annotation.ts | Create | Type definitions |
| src/index.css | Modify | Tailwind imports |
| src/App.tsx | Modify | Base scaffold |

## Success Criteria

- [ ] `npm run dev` starts development server without errors
- [ ] TypeScript compiles with no errors
- [ ] Tailwind CSS classes apply correctly
- [ ] Konva.js imports resolve correctly
- [ ] ESLint passes with no errors
- [ ] Project structure matches architecture spec

## Next Phase

[Phase 02: Image Upload](./phase-02-image-upload.md)
