# Phase 01: Setup & Configuration

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: None

## Overview

| Field | Value |
|-------|-------|
| Date | 2025-12-23 |
| Description | Install react-hot-toast and configure Toaster provider |
| Priority | High |
| Implementation Status | Pending |
| Review Status | Pending |

## Key Insights

- Project uses Next.js 16 with App Router
- Root layout at `app/layout.tsx` already has AuthProvider
- Tailwind CSS 3.4 for styling
- lucide-react available for icons

## Requirements

1. Install react-hot-toast package
2. Add Toaster component to root layout
3. Configure default toast options

## Architecture

```
app/
└── layout.tsx          # Add Toaster provider here
```

## Related Code Files

- `app/layout.tsx` - Root layout (modify)
- `package.json` - Dependencies (modify)

## Implementation Steps

### Step 1: Install Package

```bash
npm install react-hot-toast
```

### Step 2: Update Root Layout

Add Toaster component to `app/layout.tsx`:

```tsx
import { Toaster } from 'react-hot-toast';

// Inside body, after AuthProvider:
<Toaster
  position="top-center"
  reverseOrder={false}
  toastOptions={{
    duration: 4000,
    style: {
      background: '#fff',
      color: '#1f2937',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    },
  }}
/>
```

## Todo List

- [ ] Run `npm install react-hot-toast`
- [ ] Import Toaster in layout.tsx
- [ ] Add Toaster component to layout body
- [ ] Configure default toast options

## Success Criteria

- [ ] react-hot-toast in package.json dependencies
- [ ] Toaster renders without errors
- [ ] Basic toast.success('test') works

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Package version conflict | Low | Use latest stable version |
| SSR issues | Low | Toaster is client-side safe |

## Security Considerations

- No security concerns - UI-only library
- No user input handled

## Next Steps

Proceed to Phase 02: Toast Utility Wrapper
