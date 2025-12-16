# Phase 01: Project Setup

## Context
- Parent: [plan.md](./plan.md)
- Dependencies: None (initial phase)
- Docs: docs/code-standards.md

## Overview
- Date: 2025-12-15
- Priority: High
- Status: Pending
- Complexity: Simple

## Key Insights

From research: Transformers.js with SlimSAM provides optimal client-side SAM integration. Model files cached locally after first download (~22MB).

## Requirements

1. Initialize React + TypeScript project with Vite
2. Configure Transformers.js for SAM pipeline
3. Set up model download/caching strategy
4. Establish project structure per code standards

## Architecture

```
src/
├── components/           # React components
│   ├── image-upload/    # Upload component
│   ├── canvas/          # Canvas rendering
│   └── tag-panel/       # Tag management
├── hooks/               # Custom React hooks
│   ├── use-sam.ts       # SAM model hook
│   └── use-storage.ts   # Persistence hook
├── services/            # Business logic
│   ├── sam-service.ts   # SAM inference
│   ├── mask-encoder.ts  # RLE encoding
│   └── storage.ts       # localStorage ops
├── types/               # TypeScript types
│   ├── mask.ts          # Mask interfaces
│   └── annotation.ts    # Annotation types
├── utils/               # Utility functions
├── App.tsx              # Main app
└── main.tsx             # Entry point
```

## Implementation Steps

### Step 1: Create Vite Project
```bash
npm create vite@latest . -- --template react-ts
npm install
```

### Step 2: Install Dependencies
```bash
# Core
npm install @xenova/transformers

# Compression
npm install lz-string

# Dev dependencies
npm install -D @types/lz-string
```

### Step 3: Configure Vite for ONNX/WASM
```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@xenova/transformers']
  },
  build: {
    target: 'esnext'
  }
});
```

### Step 4: Create Type Definitions
```typescript
// src/types/mask.ts
export interface MaskData {
  id: string;
  rle: string;           // RLE encoded mask
  label: string;         // User-assigned tag
  bbox: [number, number, number, number];
  area: number;
  color: string;
  isVisible: boolean;
}

// src/types/annotation.ts
export interface ImageAnnotation {
  version: "1.0";
  image: {
    id: string;
    filename: string;
    width: number;
    height: number;
  };
  masks: MaskData[];
  metadata: {
    createdAt: number;
    modifiedAt: number;
    modelVersion: string;
  };
}
```

### Step 5: SAM Service Skeleton
```typescript
// src/services/sam-service.ts
import { pipeline, env } from '@xenova/transformers';

// Configure for local caching
env.allowLocalModels = false;
env.useBrowserCache = true;

export class SAMService {
  private segmenter: any = null;
  private isLoading = false;

  async initialize(onProgress?: (progress: number) => void): Promise<void> {
    // Implementation in Phase 03
  }

  async segment(imageUrl: string, point: [number, number]): Promise<MaskData[]> {
    // Implementation in Phase 03
  }
}
```

## Files to Create

| File | Purpose | Lines Est. |
|------|---------|-----------|
| `vite.config.ts` | Vite configuration | 20 |
| `src/types/mask.ts` | Mask type definitions | 30 |
| `src/types/annotation.ts` | Annotation types | 25 |
| `src/services/sam-service.ts` | SAM service skeleton | 50 |
| `src/App.tsx` | Main app component | 40 |
| `.gitignore` | Git ignore patterns | 20 |

## Success Criteria

- [ ] `npm run dev` starts without errors
- [ ] TypeScript compiles without errors
- [ ] Transformers.js imports successfully
- [ ] Project structure matches architecture
- [ ] All types defined and exported

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| WASM loading issues | High | Configure Vite correctly, test early |
| Model download size | Medium | Show progress, cache aggressively |
| Browser compatibility | Medium | Target modern browsers only |

## Next Phase

[Phase 02: Image Upload & Canvas](./phase-02-image-upload-canvas.md)
