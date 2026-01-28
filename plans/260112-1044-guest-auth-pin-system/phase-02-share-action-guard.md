# Phase 2: Share Action Guard

## Context

| Key | Value |
|-----|-------|
| Parent Plan | [plan.md](./plan.md) |
| Dependencies | Phase 1 (Guest ID Initialization) |
| Docs | `lib/guest-context.tsx`, `components/feed/PostCard.tsx` |

## Overview

| Field | Value |
|-------|-------|
| Date | 2026-01-12 |
| Priority | P1 |
| Effort | 0.5h |
| Implementation | Pending |
| Review | Pending |

**Description:** Intercept "Chia se goc Decor" share button. If guest not PIN-protected, block action and trigger PIN setup popup. If protected, allow share to proceed.

## Key Insights

- Guard pattern: check protection status before action
- Popup trigger via callback prop or context state
- Mock API simulates server-side protection check
- Share button location TBD (PostCard or separate component)

## Requirements

### R1: Mock API for Protection Check
Create `lib/mock-guest-api.ts`:
```typescript
// Simulates API call to check if guest is protected
export async function checkGuestProtection(guestId: string): Promise<boolean> {
  await delay(300); // Simulate network
  const data = getGuestData();
  return data?.is_protected ?? false;
}
```

### R2: Share Guard Logic
In component with share button:
1. User clicks "Chia se goc Decor"
2. Call `checkGuestProtection(guestId)`
3. If protected: proceed with share action
4. If not protected: show PIN setup popup (Phase 3)

### R3: Popup Trigger State
Add to GuestContext:
```typescript
showPinSetup: boolean;
setShowPinSetup: (show: boolean) => void;
```

### R4: Share Button Component
Create reusable share button or modify existing:
- Vietnamese text: "Chia se goc Decor"
- Loading state during protection check
- Disabled while checking

## Related Code

```typescript
// Share button click handler pattern
const handleShare = async () => {
  setLoading(true);
  const isProtected = await checkGuestProtection(guestId);
  setLoading(false);

  if (!isProtected) {
    setShowPinSetup(true); // Opens PIN setup popup
    return;
  }

  // Proceed with actual share logic
  proceedWithShare();
};
```

## Implementation Steps

1. Create `lib/mock-guest-api.ts` with mock functions
2. Add `showPinSetup` state to GuestContext
3. Implement guard logic in share button handler
4. Connect to PIN Setup Popup trigger (Phase 3)

## Todo

- [ ] Create lib/mock-guest-api.ts
- [ ] Add popup state to GuestContext
- [ ] Implement share button guard logic
- [ ] Add loading state to share button
- [ ] Test: unprotected guest triggers popup

## Success Criteria

- [ ] Share button shows loading during check
- [ ] Unprotected guest sees PIN setup popup
- [ ] Protected guest proceeds to share action
- [ ] No action if popup dismissed without PIN setup

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Race condition on rapid clicks | Low | Disable button during check |
| Mock API latency confusion | Low | Show loading spinner |
