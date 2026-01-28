# Phase 4: Guest Dashboard

## Context

| Key | Value |
|-----|-------|
| Parent Plan | [plan.md](./plan.md) |
| Dependencies | Phase 1, Phase 3 |
| Docs | `components/auth/LoginForm.tsx` (UI patterns) |

## Overview

| Field | Value |
|-------|-------|
| Date | 2026-01-12 |
| Priority | P2 |
| Effort | 1h |
| Implementation | Pending |
| Review | Pending |

**Description:** Simple dashboard showing guest earnings (static mock data), withdraw button (requires PIN verification), and device sync button (opens QR modal). Clean, card-based layout.

## Key Insights

- Static earnings for MVP - no real API integration
- Withdraw action requires PIN verification (reuse PinInput)
- Sync action opens QR code modal (Phase 5)
- Mobile-first, single column layout

## Requirements

### R1: Guest Dashboard Component
Create `components/guest/GuestDashboard.tsx`:

**UI Structure:**
```
[Page Container]
  [Header: "Tai khoan khach"]
  [Guest ID Badge: DECOR_XXXXXXXX]

  [Earnings Card]
    [Icon: Wallet]
    [Label: "Thu nhap hien tai"]
    [Amount: 150.000d]
    [Button: "Rut tien" - triggers PIN verify]

  [Sync Card]
    [Icon: Smartphone]
    [Label: "Dong bo thiet bi"]
    [Description: "Chuyen tai khoan sang thiet bi khac"]
    [Button: "Dong bo thiet bi" - opens QR modal]

  [Protection Status]
    [If protected: Green badge "Da bao ve"]
    [If not: Yellow badge "Chua bao ve"]
```

### R2: PinVerifyPopup Component
Create `components/guest/PinVerifyPopup.tsx`:

**Props:**
```typescript
interface PinVerifyPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;  // default "Xac nhan ma PIN"
}
```

**Behavior:**
- Reuses PinInput component
- Calls mock API to verify PIN
- Max 3 attempts before lockout (simple counter)
- On success: call onSuccess callback
- Error shake on wrong PIN

### R3: Mock API for PIN Verification
Add to `lib/mock-guest-api.ts`:
```typescript
// Store PIN in memory during session for verification
let mockStoredPin: string | null = null;

export function setMockPin(pin: string) {
  mockStoredPin = pin;
}

export async function verifyGuestPin(guestId: string, pin: string): Promise<boolean> {
  await delay(300);
  // In real app: compare with hashed PIN on server
  // Mock: compare with stored pin
  return mockStoredPin === pin;
}
```

### R4: Withdraw Action Handler
In dashboard:
1. User clicks "Rut tien"
2. Open PinVerifyPopup
3. On success: show toast "Yeu cau rut tien da duoc gui"
4. On failure: shake animation, error message

### R5: Styling Requirements
Match existing patterns:
- Card: `bg-white rounded-2xl shadow-lg p-6`
- Badge: `bg-slate-100 text-slate-600 rounded-full px-3 py-1`
- Protected badge: `bg-green-100 text-green-700`
- Unprotected badge: `bg-yellow-100 text-yellow-700`
- Amount: `text-3xl font-bold text-brand-dark`
- Buttons: `gradient-primary` style

## Related Code

```typescript
// Dashboard page structure
function GuestDashboard() {
  const { guestId, isProtected } = useGuest();
  const [showPinVerify, setShowPinVerify] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  const handleWithdraw = () => {
    if (!isProtected) {
      toast.error("Vui long bao ve tai khoan truoc");
      return;
    }
    setShowPinVerify(true);
  };

  const handleWithdrawSuccess = () => {
    setShowPinVerify(false);
    toast.success("Yeu cau rut tien da duoc gui");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* Dashboard content */}
      <PinVerifyPopup
        isOpen={showPinVerify}
        onClose={() => setShowPinVerify(false)}
        onSuccess={handleWithdrawSuccess}
      />
    </div>
  );
}
```

## Implementation Steps

1. Create `components/guest/PinVerifyPopup.tsx`
2. Add `verifyGuestPin` to mock-guest-api.ts
3. Create `components/guest/GuestDashboard.tsx`
4. Add withdraw handler with PIN verification
5. Add sync button placeholder (connects to Phase 5)
6. Create route/page for dashboard access

## Todo

- [ ] Create components/guest/PinVerifyPopup.tsx
- [ ] Add verifyGuestPin to mock API
- [ ] Create components/guest/GuestDashboard.tsx
- [ ] Implement withdraw flow with PIN check
- [ ] Add placeholder for sync button
- [ ] Create app route for dashboard
- [ ] Test PIN verification flow
- [ ] Test 3-attempt lockout

## Success Criteria

- [ ] Dashboard displays guest ID and earnings
- [ ] Withdraw requires PIN verification
- [ ] Wrong PIN shows error with shake
- [ ] Correct PIN shows success toast
- [ ] Sync button present (functional in Phase 5)
- [ ] All text in Vietnamese
- [ ] Mobile-responsive layout

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| PIN stored in memory lost on refresh | Medium | Acceptable for mock; real API would hash server-side |
| 3-attempt lockout UX | Low | Clear messaging, auto-unlock after 5 min |
