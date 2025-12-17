# Research Report: Next.js 14+ App Router Migration

**Date**: 2025-12-17
**Topic**: Migrating from Vite + React Router DOM to Next.js 14+ App Router
**Current Stack**: React 18, Vite, React Router DOM 7.10.1, Tailwind CSS
**Target Stack**: Next.js 14+, App Router, Tailwind CSS

---

## Executive Summary

Next.js 14+ App Router offers superior performance through server-first architecture, built-in code splitting, and zero-config SEO. Migration from Vite/React Router involves three phases: (1) SPA initialization as Next.js, (2) incremental routing conversion using file-based system, (3) component optimization leveraging Server Components. Critical gotchas: avoid "use client" bloat, manage Server Component → Client Component boundaries carefully, and revalidate data after mutations. Estimated effort: moderate (2-3 weeks for medium app).

---

## Key Findings

### 1. Architecture Paradigm Shift

| Aspect | Vite + React Router | Next.js 14+ App Router |
|--------|-------------------|----------------------|
| **Rendering Default** | Client-side (SPA) | Server-side (RSC) |
| **Routing** | Runtime-based (dynamic) | File-system (declarative) |
| **Data Fetching** | useEffect + hooks | Server Component fetch |
| **Bundle Size** | Full JS (slower FCP) | Minimal JS (faster FCP) |
| **Code Splitting** | Manual | Automatic per route |

**Key Impact**: Server Components by default drastically reduce JavaScript sent to browser, improving First Contentful Paint (FCP).

### 2. Project Structure Best Practices

```
gocdecor/
├── app/                  # App Router (file-based routes)
│   ├── layout.tsx       # Root layout (RSC by default)
│   ├── page.tsx         # Home page
│   ├── error.tsx        # Error boundary
│   ├── loading.tsx      # Streaming/Suspense UI
│   ├── (auth)/          # Route group (shared layout)
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── dashboard/
│       ├── layout.tsx
│       └── page.tsx
├── components/
│   ├── ui/              # Reusable UI (Button, Card, etc)
│   ├── layout/          # Layout-specific components
│   └── features/        # Feature-scoped components (auth, dashboard)
├── lib/                 # Utilities, helpers, database clients
├── styles/             # Global CSS
├── public/             # Static assets
├── next.config.js
├── tsconfig.json
└── package.json
```

**Key Rule**: Avoid >200 components in flat structure. Use feature-based organization.

### 3. Routing Migration: React Router → Next.js

#### React Router Pattern
```typescript
// React Router (Vite)
const router = createBrowserRouter([
  { path: '/products/:id', element: <ProductPage /> },
  { path: '/dashboard', element: <Dashboard /> }
]);
```

#### Next.js Equivalent
```
/app
├── products
│   └── [id]
│       └── page.tsx     // Matches /products/:id
└── dashboard
    └── page.tsx          // Matches /dashboard
```

**Link Component Changes**:
```typescript
// React Router
<Link to="/products/123">Product</Link>

// Next.js
import Link from 'next/link';
<Link href="/products/123">Product</Link>
```

#### Dynamic Routes
```typescript
// Route: /app/products/[id]/page.tsx
export default function ProductPage({
  params }: {
  params: { id: string }
}) {
  return <h1>Product {params.id}</h1>;
}
```

### 4. Server Components vs Client Components

#### Server Components (Default) - Use for:
- Data fetching from databases/APIs
- Accessing secrets/API keys safely
- Rendering HTML server-side
- Heavy computations
- Direct library usage (no browser APIs)

```typescript
// app/products/page.tsx (Server Component by default)
export default async function ProductsPage() {
  const products = await db.products.findAll();
  return <div>{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
}
```

#### Client Components - Use for:
- State management (useState)
- Event handlers (onClick, onChange)
- Browser APIs (localStorage, geolocation)
- Hooks (useEffect, useContext)
- Interactivity & real-time updates

```typescript
// components/ProductCard.tsx
'use client'; // Mark boundary at leaf level

import { useState } from 'react';

export function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  return (
    <div>
      <h3>{product.name}</h3>
      <button onClick={() => setLiked(!liked)}>
        {liked ? '❤️' : '🤍'}
      </button>
    </div>
  );
}
```

**Critical Rule**: Push "use client" to leaf components, not parents.

### 5. Critical Migration Checklist

**Phase 1: SPA Foundation**
- [ ] Install Next.js 14+: `npm install next@latest`
- [ ] Create `app/layout.tsx` (root layout)
- [ ] Create `app/page.tsx` as entry point
- [ ] Move `src/` → `src/` or keep at root
- [ ] Configure `next.config.js` and `tsconfig.json`
- [ ] Migrate static assets to `/public`
- [ ] Test: `npm run dev` runs successfully

**Phase 2: Routing Conversion**
- [ ] Audit React Router routes (document all paths)
- [ ] Convert each route to file-based structure
- [ ] Replace `<Link to="">` with `<Link href="">`
- [ ] Migrate `useParams()` → destructure `params` prop
- [ ] Replace `useNavigate()` with `useRouter` from `next/navigation`
- [ ] Convert dynamic routes: `:id` → `[id]`
- [ ] Remove React Router provider wrapper

**Phase 3: Component Optimization**
- [ ] Audit data fetching: move from `useEffect` to Server Components
- [ ] Add "use client" only to interactive components
- [ ] Implement Suspense boundaries for streaming
- [ ] Replace `getServerSideProps/getStaticProps` with direct fetch
- [ ] Set up `revalidateTag()` for mutations
- [ ] Test full page functionality

---

## Common Pitfalls & Solutions

| Pitfall | Problem | Solution |
|---------|---------|----------|
| **Unnecessary "use client"** | Bloats client bundle | Add only to interactive leaves |
| **Calling Route Handlers from Server Components** | Extra network hop | Call logic directly in SC |
| **React Context in Server Components** | Runtime error | Create separate Provider as Client Component |
| **Forgetting revalidation after mutations** | Stale data displayed | Use `revalidateTag()` in mutation |
| **Using localStorage without check** | Server rendering breaks | Wrap with `useEffect` or client boundary |
| **404/500.js conflict** | File structure errors | Use `error.tsx` + `not-found.tsx` instead |
| **Complex routing in file system** | Awkward nested structures | Use route groups `(name)/` for logical grouping |
| **useEffect for static data** | Degrades SEO, slow FCP | Fetch in Server Component |
| **Serialization of props** | Props passed to Client Components must serialize | Avoid Date, functions, undefined in props |
| **Confusion: Client Components SSR'd** | Misconception they're client-only | Server renders, then hydrates client |

---

## Code Migration Examples

### Example 1: Product List Page

**Before (Vite + React Router)**
```typescript
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(setProduct);
  }, [id]);

  return <div>{product?.name}</div>;
}
```

**After (Next.js App Router - Server Component)**
```typescript
// app/products/[id]/page.tsx
export default async function ProductPage({
  params
}: {
  params: { id: string }
}) {
  const res = await fetch(`https://api.example.com/products/${params.id}`, {
    next: { revalidate: 3600 } // ISR: revalidate every hour
  });
  const product = await res.json();

  return <div>{product.name}</div>;
}
```

### Example 2: Form with Interactivity

**Before (Vite)**
```typescript
import { useState } from 'react';

export function AddToCart({ productId }) {
  const [quantity, setQuantity] = useState(1);

  const handleClick = async () => {
    await fetch('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  };

  return (
    <div>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.valueAsNumber)}
      />
      <button onClick={handleClick}>Add to Cart</button>
    </div>
  );
}
```

**After (Next.js - Client Component only where needed)**
```typescript
// components/AddToCart.tsx
'use client';

import { useState } from 'react';

export function AddToCart({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);

  const handleClick = async () => {
    await fetch('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  };

  return (
    <div>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.valueAsNumber)}
      />
      <button onClick={handleClick}>Add to Cart</button>
    </div>
  );
}
```

---

## Installation & Initial Setup

```bash
# 1. Create Next.js project (choose: Tailwind, TS, ESLint, App Router)
npx create-next-app@latest gocdecor --typescript --tailwind --eslint

# 2. Install additional dependencies from current project
npm install react-router-dom lucide-react @headlessui/react

# 3. Copy styles
cp src/index.css app/globals.css

# 4. Update tsconfig.json for path aliases
# Add to compilerOptions:
# "baseUrl": ".",
# "paths": { "@/*": ["./src/*"] }

# 5. Run dev server
npm run dev
```

---

## Performance Gains Expected

- **First Contentful Paint (FCP)**: 30-50% faster (less JS to download)
- **Time to Interactive**: 20-40% faster (Server rendering)
- **Bundle Size**: 40-60% reduction in client JS
- **SEO**: Automatic metadata, better crawlability
- **Caching**: ISR (Incremental Static Regeneration) by default

---

## Resources & References

### Official Documentation
- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Migrating from Vite to Next.js](https://nextjs.org/docs/app/guides/migrating/from-vite)
- [App Router Migration Guide](https://nextjs.org/docs/app/guides/migrating/app-router-migration)
- [Server & Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Common Mistakes with App Router](https://vercel.com/blog/common-mistakes-with-the-next-js-app-router-and-how-to-fix-them)

### Recommended Tutorials & Articles
- [Inside the App Router: Best Practices 2025](https://medium.com/better-dev-nextjs-react/inside-the-app-router-best-practices-for-next-js-file-and-directory-structure-2025-edition-ed6bc14a8da3)
- [Next.js App Router Project Structure](https://thiraphat-ps-dev.medium.com/mastering-next-js-app-router-best-practices-for-structuring-your-application-3f8cf0c76580)
- [Migrating Vite to Next.js - Inngest](https://www.inngest.com/blog/migrating-from-vite-to-nextjs)
- [Next.js Migration from React Router](https://www.geeksforgeeks.org/next-js-migrating-from-react-router/)

### Community Resources
- [Next.js Discord](https://discord.gg/nextjs)
- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
- [Stack Overflow: Next.js tag](https://stackoverflow.com/questions/tagged/next.js)

---

## Unresolved Questions

1. **State Management**: Should use Context with providers (Redux alternative recommended for complex state)
2. **Testing Strategy**: How to test Server Components with Jest/Vitest (async boundaries)?
3. **Environment Variables**: .env.local vs .env.production for API keys in RSC?
4. **Middleware**: Where to place auth middleware in App Router flow?

---

## Migration Timeline Estimate

- **Phase 1 (Foundation)**: 2-3 days
- **Phase 2 (Routing)**: 3-5 days
- **Phase 3 (Optimization)**: 3-5 days
- **Testing & Refinement**: 2-3 days

**Total**: ~10-15 days for medium-sized app (50-100 routes)

---

*Report compiled from Next.js official documentation, Vercel engineering blog, and community best practices (2025).*
