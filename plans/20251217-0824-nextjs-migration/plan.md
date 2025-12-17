# Next.js Migration Plan

**Date**: 2025-12-17
**Status**: Draft
**Priority**: High
**Estimated Effort**: 3-5 days

---

## Executive Summary

Migrate Goc Decor from Vite + React Router to Next.js 14+ App Router. Project is 100% client-side (localStorage, browser APIs, animations) - use "use client" throughout while leveraging Next.js file-based routing.

---

## Current State Analysis

| Aspect | Current | Target |
|--------|---------|--------|
| Build Tool | Vite 6 | Next.js 14+ |
| Router | react-router-dom 7.10.1 | App Router (file-based) |
| Entry | main.tsx + App.tsx | app/layout.tsx + page.tsx |
| CSS | Tailwind 3.4 + index.css | Tailwind 3.4 + globals.css |

**Routes**: `/` (HomePage), `/hotspot` (HotspotEditorPage)

**Client-Side Dependencies** (require "use client"):
- `useImageTags` - localStorage persistence
- `useInView` - IntersectionObserver
- `useNavigate` - navigation
- All components use hooks/events

---

## Target Structure

```
gocdecor/
├── app/
│   ├── layout.tsx        # Root layout (imports globals.css)
│   ├── page.tsx          # HomePage wrapper
│   └── hotspot/
│       └── page.tsx      # HotspotEditorPage wrapper
├── components/           # Keep existing structure
├── hooks/                # Keep existing hooks
├── lib/                  # Renamed from utils/
├── types/
├── public/
├── globals.css           # Renamed from index.css
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

---

## Phases

| Phase | File | Description | Est. Time |
|-------|------|-------------|-----------|
| 1 | [phase-01-project-setup.md](./phase-01-project-setup.md) | Initialize Next.js, update deps | 2-3h |
| 2 | [phase-02-structure-migration.md](./phase-02-structure-migration.md) | Move files, create app/ structure | 1-2h |
| 3 | [phase-03-routing-conversion.md](./phase-03-routing-conversion.md) | Convert routing, update imports | 2-3h |
| 4 | [phase-04-component-adaptation.md](./phase-04-component-adaptation.md) | Add "use client", fix browser APIs | 2-3h |
| 5 | [phase-05-styling-config.md](./phase-05-styling-config.md) | Tailwind, globals.css migration | 1-2h |
| 6 | [phase-06-testing-verification.md](./phase-06-testing-verification.md) | Test all routes, verify build | 2-3h |

---

## Key Decisions

1. **Keep SPA behavior**: All pages use "use client" - no RSC optimization yet
2. **Minimal restructure**: Preserve components/, hooks/, types/ organization
3. **Same styling**: Tailwind config moves as-is with path updates

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| react-zoom-pan-pinch SSR issues | High | Medium | Wrap in "use client" boundary |
| localStorage SSR errors | High | High | useEffect guard in hooks |
| Animation timing changes | Low | Low | Keep same Tailwind config |

---

## Success Criteria

- [ ] `npm run dev` starts without errors
- [ ] `/` renders HomePage with animations
- [ ] `/hotspot` renders editor with full functionality
- [ ] localStorage persistence works
- [ ] Image upload/tagging works
- [ ] Pinch-zoom works on mobile
- [ ] `npm run build` succeeds
- [ ] Production deploy works
