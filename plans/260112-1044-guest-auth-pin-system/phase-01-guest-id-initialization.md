# Phase 1: Guest ID Initialization

## Context

| Key | Value |
|-----|-------|
| Parent Plan | [plan.md](./plan.md) |
| Dependencies | None |
| Docs | `lib/auth-context.tsx`, `lib/storage.ts` |

## Overview

| Field | Value |
|-------|-------|
| Date | 2026-01-12 |
| Priority | P1 |
| Effort | 1h |
| Implementation | Pending |
| Review | Pending |

**Description:** Create guest state management with auto-generated device ID on first visit. ID format: `DECOR_` + 8 alphanumeric chars. Store in localStorage with protection status.

## Key Insights

- Follow `auth-context.tsx` pattern: Context + Provider + useHook
- Use `storage.ts` pattern for localStorage wrapper
- Generate ID client-side only (SSR safety with useEffect)
- No sensitive data stored - just ID and boolean flag

## Requirements

### R1: Guest Storage Utility
Create `lib/guest-storage.ts`:
- `STORAGE_KEY = 'gocdecor-guest'`
- `getGuestData()`: Return `{ guest_id, is_protected }` or null
- `setGuestData(data)`: Save to localStorage
- `clearGuestData()`: Remove all guest data

### R2: Guest ID Generator
- Format: `DECOR_` + 8 random alphanumeric (uppercase)
- Example: `DECOR_A1B2C3D4`
- Use `crypto.getRandomValues()` for randomness

### R3: Guest Context Provider
Create `lib/guest-context.tsx`:
- State: `guestId`, `isProtected`, `loading`
- Auto-initialize ID on mount if not exists
- Actions: `setProtected()`, `clearGuest()`
- Must handle SSR (check `typeof window`)

### R4: Layout Integration
Modify `app/layout.tsx`:
- Import `GuestProvider`
- Wrap children: `<AuthProvider><GuestProvider>{children}</GuestProvider></AuthProvider>`

## Related Code

```typescript
// lib/guest-storage.ts - Storage shape
type GuestData = {
  guest_id: string;
  is_protected: boolean;
  created_at: number;
};

// lib/guest-context.tsx - Context shape
type GuestContextType = {
  guestId: string | null;
  isProtected: boolean;
  loading: boolean;
  setProtected: () => void;
  updateGuestId: (id: string) => void; // For QR sync
  clearGuest: () => void;
};
```

## Implementation Steps

1. Create `lib/guest-storage.ts` with CRUD functions
2. Create `lib/guest-context.tsx` with Provider + hook
3. Add ID generation logic in Provider useEffect
4. Modify `app/layout.tsx` to wrap with GuestProvider
5. Test: Clear localStorage, refresh, verify ID generated

## Todo

- [ ] Create lib/guest-storage.ts
- [ ] Create lib/guest-context.tsx
- [ ] Add GuestProvider to app/layout.tsx
- [ ] Verify ID persists across page refresh
- [ ] Verify new ID generated after clearing storage

## Success Criteria

- [ ] Guest ID auto-generated on first visit
- [ ] ID format matches `DECOR_XXXXXXXX`
- [ ] ID persists across browser sessions
- [ ] `is_protected` defaults to false
- [ ] `useGuest()` hook works in any component

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| SSR hydration mismatch | Medium | Use useEffect for client-only init |
| localStorage not available | Low | Try-catch with fallback |
| ID collision | Very Low | 36^8 = 2.8 trillion combinations |
