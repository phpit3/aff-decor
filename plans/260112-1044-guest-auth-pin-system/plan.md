---
title: "Guest Auth PIN System"
description: "Guest-based authentication with PIN protection and QR sync"
status: completed
priority: P1
effort: 6h
branch: feat/optionA-post-card
tags: [auth, guest, pin, qr-sync]
created: 2026-01-12
completed: 2026-01-12
---

# Guest Authentication System with PIN Protection

## Overview

Implement guest-based auth with device-bound ID, PIN protection for sensitive actions, and QR-based device sync. No OAuth/email - pure localStorage + mock API approach.

## Architecture

```
GuestProvider (Context)
├── guest_id: string (DECOR_XXXXXXXX)
├── is_protected: boolean
├── checkProtection(): Promise<boolean>
└── setProtected(): void

Components
├── PinInput.tsx (reusable 6-digit input)
├── PinSetupPopup.tsx (first-time PIN creation)
├── PinVerifyPopup.tsx (verification modal)
├── GuestDashboard.tsx (earnings + actions)
├── QrCodeModal.tsx (display sync QR)
└── QrScannerModal.tsx (scan to sync)
```

## Dependencies

```bash
npm install qrcode.react html5-qrcode
```

## Phases

| Phase | Description | Effort | File |
|-------|-------------|--------|------|
| 1 | Guest ID Initialization | 1h | [phase-01](./phase-01-guest-id-initialization.md) |
| 2 | Share Action Guard | 0.5h | [phase-02](./phase-02-share-action-guard.md) |
| 3 | PIN Setup Popup | 1.5h | [phase-03](./phase-03-pin-setup-popup.md) |
| 4 | Guest Dashboard | 1h | [phase-04](./phase-04-guest-dashboard.md) |
| 5 | QR Sync Feature | 2h | [phase-05](./phase-05-qr-sync.md) |

## File Changes

**New Files:**
- `lib/guest-context.tsx` - Guest state management
- `lib/guest-storage.ts` - localStorage utils
- `lib/mock-guest-api.ts` - Mock API responses
- `components/guest/PinInput.tsx` - 6-digit PIN component
- `components/guest/PinSetupPopup.tsx` - PIN creation modal
- `components/guest/PinVerifyPopup.tsx` - PIN verification modal
- `components/guest/GuestDashboard.tsx` - Earnings view
- `components/guest/QrCodeModal.tsx` - QR generation
- `components/guest/QrScannerModal.tsx` - QR scanning

**Modified Files:**
- `app/layout.tsx` - Add GuestProvider wrapper
- `tailwind.config.js` - Add shake animation keyframe

## Success Criteria

1. Guest ID persists across sessions
2. PIN setup blocks share action until complete
3. PIN verification works for withdraw action
4. QR sync transfers guest ID between devices
5. All UI in Vietnamese, mobile-first

## Research References

- [QR Libraries](./research/researcher-qr-libraries.md) - qrcode.react, html5-qrcode usage
- [PIN Patterns](./research/researcher-pin-input-patterns.md) - Custom component approach

## Validation Summary

**Validated:** 2026-01-12
**Questions asked:** 7

### Confirmed Decisions

| Decision | User Choice |
|----------|-------------|
| PIN expiry | Không, PIN vĩnh viễn |
| PIN lockout | 3 lần sai → khóa 5 phút |
| QR TTL | 5 phút hết hạn |
| Self-scan detection | Hiện cảnh báo, chặn action |
| PIN display mode | Dấu chấm (●●●●●●) |
| Mock balance | 150.000đ |
| Withdraw PIN | Bắt buộc xác minh PIN trước |

### Action Items

- [ ] Add PIN lockout logic (3 attempts, 5-min cooldown) to Phase 3
- [ ] Add QR expiration timestamp check (5-min TTL) to Phase 5
- [ ] Add self-scan detection logic to QrScannerModal
- [ ] Update GuestDashboard mock balance to 150.000đ
