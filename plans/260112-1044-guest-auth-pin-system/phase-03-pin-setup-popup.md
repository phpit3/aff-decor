# Phase 3: PIN Setup Popup

## Context

| Key | Value |
|-----|-------|
| Parent Plan | [plan.md](./plan.md) |
| Dependencies | Phase 1, Phase 2 |
| Docs | [PIN Patterns Research](./research/researcher-pin-input-patterns.md) |
| UI Reference | `components/auth/LoginForm.tsx` |

## Overview

| Field | Value |
|-------|-------|
| Date | 2026-01-12 |
| Priority | P1 |
| Effort | 1.5h |
| Implementation | Pending |
| Review | Pending |

**Description:** Modal popup with 6-digit PIN input. Custom component (no external lib). Auto-focus, paste handling, dot masking. Vietnamese text. On confirm, save PIN via mock API and update protection status.

## Key Insights (from Research)

- Custom component preferred over libraries (YAGNI)
- 6 individual boxes with hidden single input technique
- Display dots (masking) for security
- Auto-advance on digit entry, backspace goes back
- Paste handling: extract 6 digits, distribute
- Shake animation on error (add to tailwind.config.js)
- Mobile: `inputMode="numeric"` for keyboard

## Requirements

### R1: PinInput Component
Create `components/guest/PinInput.tsx`:

**Props:**
```typescript
interface PinInputProps {
  length?: number;           // default 6
  onComplete: (pin: string) => void;
  displayMode?: 'dot' | 'number'; // default 'dot'
  disabled?: boolean;
  error?: boolean;           // triggers shake animation
  autoFocus?: boolean;       // default true
}
```

**Behavior:**
- 6 styled boxes showing dots when filled
- Hidden input captures keyboard, distributes to boxes
- Auto-submit when all 6 digits entered
- Backspace clears current, moves focus back
- Paste extracts first 6 digits

### R2: PinSetupPopup Component
Create `components/guest/PinSetupPopup.tsx`:

**UI Structure:**
```
[Overlay]
  [Modal Card]
    [Title: "Bao ve tai khoan cua ban"]
    [Subtitle: "Nhap ma PIN 6 so de bao mat goc Decor"]
    [PinInput]
    [Error message if any]
    [Button: "Xac nhan & Bao ve tai khoan"]
    [Close X button]
```

**States:**
- `idle`: Initial, waiting for input
- `submitting`: PIN entered, calling API
- `error`: Invalid PIN, show shake + message
- `success`: Close popup, update context

### R3: Mock API for PIN Save
Add to `lib/mock-guest-api.ts`:
```typescript
export async function saveGuestPin(guestId: string, pin: string): Promise<void> {
  await delay(500);
  // In real app: hash PIN, send to server
  // Mock: just update localStorage
  const data = getGuestData();
  if (data) {
    setGuestData({ ...data, is_protected: true });
  }
}
```

### R4: Tailwind Shake Animation
Add to `tailwind.config.js` keyframes:
```javascript
shake: {
  '0%, 100%': { transform: 'translateX(0)' },
  '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
  '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
}
// animation: { shake: 'shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)' }
```

### R5: Styling Requirements
Match existing design patterns from LoginForm.tsx:
- `rounded-xl` borders
- `border-slate-200` default, `border-brand-primary` focus
- `bg-slate-50/50` input background
- `gradient-primary` button
- `focus:ring-3 focus:ring-brand-primary/10`
- Error: `bg-red-50 border-red-100`
- Icons: lucide-react (`Lock`, `CheckCircle2`, `Loader2`)

## Related Code

```typescript
// PinInput box styling
const boxClasses = cn(
  "w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center",
  "text-xl font-bold transition-all duration-200",
  {
    "border-slate-200 bg-slate-50/50": !filled && !error,
    "border-brand-primary bg-white": filled && !error,
    "border-red-400 bg-red-50": error,
  }
);
```

## Implementation Steps

1. Add shake keyframe to tailwind.config.js
2. Create `components/guest/PinInput.tsx` component
3. Create `components/guest/PinSetupPopup.tsx` modal
4. Add `saveGuestPin` to mock-guest-api.ts
5. Connect popup to GuestContext state
6. Test: complete flow from unprotected to protected

## Todo

- [ ] Add shake animation to tailwind.config.js
- [ ] Create components/guest/PinInput.tsx
- [ ] Implement auto-focus and paste handling
- [ ] Create components/guest/PinSetupPopup.tsx
- [ ] Add saveGuestPin to mock API
- [ ] Connect popup visibility to GuestContext
- [ ] Test on mobile (numeric keyboard)
- [ ] Test shake animation on error

## Success Criteria

- [ ] PIN input shows 6 boxes with dot masking
- [ ] Typing advances focus automatically
- [ ] Paste fills all boxes correctly
- [ ] Backspace navigates backward
- [ ] Submit updates is_protected to true
- [ ] Shake animation on validation error
- [ ] Mobile shows numeric keyboard
- [ ] All text in Vietnamese

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Mobile keyboard issues | Medium | Test iOS Safari, Android Chrome |
| Paste not working on some browsers | Low | Fallback to manual input |
| Animation jank | Low | Use transform only, will-change |
