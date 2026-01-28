# PIN Input UI Patterns Research
**Date**: 2026-01-12 | **Context**: GocDecor Guest Auth PIN System

---

## Executive Summary

For 6-digit PIN input in React, **recommend custom lightweight component** over external libs. Stack: Next.js 18.3, Tailwind, React 18.3, Headless UI. Custom implementation provides fine-grained control, zero dependencies, and aligns with design system.

---

## 1. Pattern: 6-Digit PIN with Separate Boxes

### Best Practices

**Auto-focus Flow**
- Single input field (hidden) with 6 display boxes
- Keyboard input → splits into boxes, auto-advances cursor
- Backspace deletes current digit, focuses previous box
- Last box filled → trigger submission callback

**Paste Handling**
- Detect clipboard paste (onPaste event)
- Extract 6+ digit string, distribute across boxes
- Trim to 6 digits, auto-submit if complete
- Handle non-numeric input gracefully (strip invalid chars)

**Mobile Numeric Keyboard**
- Set `type="number"` or `inputMode="numeric"` on hidden input
- iOS/Android show numeric-only keyboards
- Use `-webkit-outer-spin-button: none` to hide spinners
- Text selection on tap: `onFocus={() => input.select()}`

**Visual States**
- Empty: light gray border, white bg
- Filled: blue border (primary), centered digit
- Error shake: `animate-shake` + red border
- Success: green checkmark, glow effect
- Focus: ring-3 with primary color, consistent with LoginForm pattern

### Example Flow
```
User types "1" → Box 1 filled, focus → Box 2
User pastes "123456" → All boxes filled, auto-submit
User backspaces at Box 3 → Box 3 clears, focus ← Box 2
```

---

## 2. Library Analysis

### react-otp-input (npm)
**Status**: Popular but aging (~2k npm downloads/week)
- Pros: Pre-built, handles paste/backspace, mobile support
- Cons: 3.2KB gzipped, unmaintained since 2021, bundle bloat for simple use case
- Verdict: **Not recommended** - YAGNI principle. Custom 150-line component sufficient.

### Alternatives Evaluated
- `react-pin-input` - Similar issues, older maintenance
- `otp-input` - More bloat, unclear typing
- Custom hook - **Recommended path**

### Recommendation
**Build custom `<PINInput />` component** (Tailwind styled):
- ≤200 lines TypeScript
- Zero external deps
- Full control over design/behavior
- Easy to modify for future requirements
- Faster load time than libraries

---

## 3. Security Considerations

### Input Masking
**Approach**: Display dots (●) instead of numbers on-screen
- HTML: Replace digit display with `<span>●</span>` in box
- Keyboard: Still captures numeric input, user sees dots
- Security: Prevents shoulder surfing in public
- Trade-off: User can't verify typed PIN visually (acceptable for auth)

**Implementation**:
```jsx
// Display logic
<div>{pinFilled ? '●' : ''}</div>
```

### Prevent Screen Recording
**Limits**:
- Cannot block Android/iOS native recording (OS-level permission)
- Can implement: Flag input as sensitive (doesn't help much)
- Recommendation: Accept limitation, rely on OAuth/session tokens post-auth

**Best Practice**: PIN is temporary auth factor, expires after 5-10 min. Security via:
- Short TTL (5 min)
- Single-use tokens
- Rate limiting (3 attempts max)
- Backend validation only

### localStorage Security (if storing)
**NEVER store raw PIN**. If caching auth state:
```javascript
// Bad (don't do this)
localStorage.setItem('pin', pin)

// Acceptable (if necessary)
const encrypted = await encryptWithBrowserCryptoAPI(pin)
sessionStorage.setItem('encrypted_pin', encrypted) // Use sessionStorage, not localStorage
```

**Better**: Use httpOnly cookies for token storage, no client-side PIN persistence.

---

## 4. Animation Patterns

### Error Shake
```javascript
// Tailwind config - add to tailwind.config.ts
keyframes: {
  shake: {
    '0%, 100%': { transform: 'translateX(0)' },
    '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
    '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
  }
}
animation: {
  shake: 'shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
}

// Usage
<div className={error ? 'animate-shake' : ''}>...</div>
```

### Success Feedback
- Green checkmark appears (0.3s fade-in)
- All boxes highlight green border + soft glow
- Disable input, show "Verified!" text
- Auto-redirect or emit callback after 1s

### Loading State
- Spinner in center box (Loader2 icon from lucide-react)
- Disable input during verification
- Show "Verifying..." message below
- Keep visual structure intact

---

## 5. Recommended Implementation Path

### Component Structure
```
PINInput
├── State: pinDigits (array[6]), error (bool), loading (bool)
├── Handlers: handleInputChange, handlePaste, handleKeyDown
├── Display: 6 boxes + status message
└── Validation: client-side format check only
```

### Props Interface
```typescript
interface PINInputProps {
  onComplete: (pin: string) => Promise<void>
  length?: number  // default 6
  displayMode?: 'dot' | 'number'  // default 'dot'
  autoSubmit?: boolean  // default true
  disabled?: boolean
}
```

### Integration with Existing Design
- Use existing Tailwind tokens: `border-slate-200`, `bg-slate-50/50`, `focus:border-brand-primary`
- Match button styling: `rounded-xl` borders, `transition-all duration-200`
- Use lucide-react: `CheckCircle2`, `Loader2` for feedback
- Error color: `bg-red-50 border-red-100` (see LoginForm.tsx pattern)

---

## 6. Performance Considerations

- **Bundle**: Custom component adds <2KB (minified)
- **Re-renders**: Controlled via `pinDigits` state, minimal overhead
- **Mobile**: No layout shift on keyboard appearance (fixed input height)
- **Accessibility**: ARIA labels, keyboard navigation (Tab/Shift+Tab), clear error messaging

---

## Development Checklist

- [ ] Create `components/auth/PINInput.tsx` component
- [ ] Add Tailwind `shake` animation to config
- [ ] Implement paste handling with validation
- [ ] Add loading/error state UI
- [ ] Test on mobile (iOS Safari, Android Chrome)
- [ ] Add storybook or component test
- [ ] Document props + usage in code comments

---

## Unresolved Questions

1. PIN expiry handling - should UI show countdown timer? (recommend backend-driven)
2. Resend PIN flow - separate component or integrated? (recommend separate `<ResendPINButton />`)
3. PIN input accessibility - screen reader support? (add `aria-label="PIN digit X of 6"`)
4. Mobile web vs PWA - any special considerations? (standard HTML numeric input handles both)
5. Error message specificity - "Invalid PIN" vs specific error codes? (recommend generic to avoid enumeration attacks)
