# Phase 02: Toast Utility Wrapper

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: Phase 01 (Setup & Configuration)

## Overview

| Field | Value |
|-------|-------|
| Date | 2025-12-23 |
| Description | Create typed toast utility with all toast types |
| Priority | High |
| Implementation Status | Pending |
| Review Status | Pending |

## Key Insights

- react-hot-toast provides success, error, loading natively
- info and warning need custom styling
- promise() handles async operations elegantly
- lucide-react icons available for custom toasts

## Requirements

1. Create toast utility wrapper at `lib/toast.ts`
2. Typed functions for all toast types:
   - `showSuccess(message)`
   - `showError(message)`
   - `showInfo(message)` - custom styling
   - `showWarning(message)` - custom styling
   - `showLoading(message)` - returns toast ID
   - `showPromise(promise, messages)` - async handling
   - `dismiss(toastId?)` - dismiss toasts

## Architecture

```
lib/
└── toast.ts           # Toast utility wrapper (new)
```

## Related Code Files

- `lib/toast.ts` - Toast utilities (create)
- `lib/utils.ts` - cn() utility (reference)

## Implementation Steps

### Step 1: Create Toast Utility File

Create `lib/toast.ts`:

```tsx
import toast, { type ToastOptions } from 'react-hot-toast';
import { CheckCircle, XCircle, Info, AlertTriangle, Loader } from 'lucide-react';
import { createElement } from 'react';

const defaultOptions: ToastOptions = {
  duration: 4000,
};

// Success toast - green styling
export function showSuccess(message: string, options?: ToastOptions) {
  return toast.success(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#ecfdf5',
      color: '#065f46',
      border: '1px solid #a7f3d0',
    },
    icon: createElement(CheckCircle, { className: 'w-5 h-5 text-emerald-600' }),
  });
}

// Error toast - red styling
export function showError(message: string, options?: ToastOptions) {
  return toast.error(message, {
    ...defaultOptions,
    duration: 5000,
    ...options,
    style: {
      background: '#fef2f2',
      color: '#991b1b',
      border: '1px solid #fecaca',
    },
    icon: createElement(XCircle, { className: 'w-5 h-5 text-red-600' }),
  });
}

// Info toast - blue styling (custom)
export function showInfo(message: string, options?: ToastOptions) {
  return toast(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#eff6ff',
      color: '#1e40af',
      border: '1px solid #bfdbfe',
    },
    icon: createElement(Info, { className: 'w-5 h-5 text-blue-600' }),
  });
}

// Warning toast - yellow styling (custom)
export function showWarning(message: string, options?: ToastOptions) {
  return toast(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#fffbeb',
      color: '#92400e',
      border: '1px solid #fde68a',
    },
    icon: createElement(AlertTriangle, { className: 'w-5 h-5 text-amber-600' }),
  });
}

// Loading toast - returns toast ID for dismissal
export function showLoading(message: string, options?: ToastOptions) {
  return toast.loading(message, {
    ...options,
    style: {
      background: '#f9fafb',
      color: '#374151',
      border: '1px solid #e5e7eb',
    },
  });
}

// Promise toast - handles async operations
type PromiseMessages<T> = {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((err: unknown) => string);
};

export function showPromise<T>(
  promise: Promise<T>,
  messages: PromiseMessages<T>,
  options?: ToastOptions
) {
  return toast.promise(promise, messages, {
    ...defaultOptions,
    ...options,
  });
}

// Dismiss toast(s)
export function dismiss(toastId?: string) {
  if (toastId) {
    toast.dismiss(toastId);
  } else {
    toast.dismiss();
  }
}

// Re-export toast for custom usage
export { toast };
```

## Todo List

- [ ] Create lib/toast.ts file
- [ ] Implement showSuccess function
- [ ] Implement showError function
- [ ] Implement showInfo function (custom)
- [ ] Implement showWarning function (custom)
- [ ] Implement showLoading function
- [ ] Implement showPromise function
- [ ] Implement dismiss function
- [ ] Export toast for custom usage

## Success Criteria

- [ ] All toast types render correctly
- [ ] Icons display properly
- [ ] Styling matches Tailwind colors
- [ ] TypeScript types work correctly
- [ ] Loading toast can be dismissed

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Icon import size | Low | Tree-shaking handles it |
| Type inference | Low | Explicit types provided |

## Security Considerations

- Sanitize user-provided messages if displaying user input
- No XSS risk with react-hot-toast (uses React rendering)

## Usage Examples

```tsx
import { showSuccess, showError, showPromise, showLoading, dismiss } from '@/lib/toast';

// Basic usage
showSuccess('Profile updated!');
showError('Failed to save changes');
showInfo('New features available');
showWarning('Your session expires in 5 minutes');

// Loading with dismiss
const toastId = showLoading('Saving...');
// later...
dismiss(toastId);
showSuccess('Saved!');

// Promise handling
showPromise(
  saveData(),
  {
    loading: 'Saving...',
    success: 'Saved successfully!',
    error: (err) => `Error: ${err.message}`,
  }
);
```

## Next Steps

- Implementation complete after this phase
- Consider adding custom toast component for complex content (future)
