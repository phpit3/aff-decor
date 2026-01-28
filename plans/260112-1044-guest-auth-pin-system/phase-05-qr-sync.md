# Phase 5: QR Sync Feature

## Context

| Key | Value |
|-----|-------|
| Parent Plan | [plan.md](./plan.md) |
| Dependencies | Phase 1, Phase 3, Phase 4 |
| Docs | [QR Libraries Research](./research/researcher-qr-libraries.md) |

## Overview

| Field | Value |
|-------|-------|
| Date | 2026-01-12 |
| Priority | P2 |
| Effort | 2h |
| Implementation | Pending |
| Review | Pending |

**Description:** Enable device sync via QR code. Source device displays QR with guest ID (NO PIN). Target device scans QR, saves ID, then requires PIN input to complete sync. Uses qrcode.react for generation and html5-qrcode for scanning.

## Key Insights (from Research)

**QR Generation (qrcode.react):**
- Bundle: ~4KB gzipped
- Use `level="H"` for high error correction
- Canvas output for performance
- Can embed logo in center

**QR Scanning (html5-qrcode):**
- Bundle: ~20KB
- Requires HTTPS in production (localhost exempt)
- Camera permission handling needed
- Fallback to file upload when camera unavailable
- iOS 14.5+, Android 5+ support

**Security:**
- QR contains only guest_id, NOT the PIN
- After scan, user must enter PIN to complete sync
- Prevents unauthorized device takeover

## Requirements

### R1: QR Code Modal
Create `components/guest/QrCodeModal.tsx`:

**Props:**
```typescript
interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}
```

**UI Structure:**
```
[Modal Overlay]
  [Modal Card]
    [Title: "Dong bo thiet bi"]
    [Subtitle: "Quet ma nay tu thiet bi moi"]
    [QR Code - 256x256]
    [Guest ID text below QR]
    [Button: "Dong"]
```

**QR Content:**
```json
{
  "type": "gocdecor_sync",
  "id": "DECOR_XXXXXXXX",
  "ts": 1736668800
}
```

### R2: QR Scanner Modal
Create `components/guest/QrScannerModal.tsx`:

**Props:**
```typescript
interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (guestId: string) => void;
}
```

**States:**
1. `permission_request`: Ask camera permission
2. `scanning`: Camera active, scanning
3. `scanned`: QR found, show confirmation
4. `error`: Camera unavailable, show fallback

**Fallback:** File input to upload QR image when camera unavailable

### R3: Sync Completion Flow
After successful QR scan:
1. Parse QR data, extract guest_id
2. Show PIN verification popup
3. On correct PIN:
   - Update localStorage with new guest_id
   - Update GuestContext
   - Show success toast
4. On wrong PIN: Shake, error message

### R4: Scanner Hook
Create `hooks/useQrScanner.ts`:
```typescript
interface UseQrScannerOptions {
  onScan: (data: string) => void;
  onError?: (error: Error) => void;
}

function useQrScanner(containerId: string, options: UseQrScannerOptions) {
  // Initialize Html5QrcodeScanner
  // Handle cleanup
  // Return: { start, stop, isScanning }
}
```

### R5: Camera Permission Handling
```typescript
async function requestCameraPermission(): Promise<boolean> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });
    stream.getTracks().forEach(t => t.stop());
    return true;
  } catch {
    return false;
  }
}
```

### R6: Dependencies Installation
```bash
npm install qrcode.react html5-qrcode
```

Add types if needed:
```bash
npm install -D @types/qrcode.react
```

## Related Code

```typescript
// QR Code generation
import { QRCodeCanvas } from 'qrcode.react';

function QrCodeDisplay({ guestId }: { guestId: string }) {
  const qrData = JSON.stringify({
    type: 'gocdecor_sync',
    id: guestId,
    ts: Date.now()
  });

  return (
    <QRCodeCanvas
      value={qrData}
      size={256}
      level="H"
      includeMargin={true}
      bgColor="#ffffff"
      fgColor="#082A32"
    />
  );
}
```

```typescript
// Scanner initialization
import { Html5QrcodeScanner } from 'html5-qrcode';

useEffect(() => {
  const scanner = new Html5QrcodeScanner(
    'qr-reader',
    { fps: 10, qrbox: { width: 250, height: 250 } },
    false
  );

  scanner.render(
    (decodedText) => {
      const data = JSON.parse(decodedText);
      if (data.type === 'gocdecor_sync') {
        onScanSuccess(data.id);
        scanner.pause();
      }
    },
    () => {} // Error handler
  );

  return () => scanner.clear();
}, []);
```

## Implementation Steps

1. Install dependencies: `npm install qrcode.react html5-qrcode`
2. Create `components/guest/QrCodeModal.tsx`
3. Create `hooks/useQrScanner.ts`
4. Create `components/guest/QrScannerModal.tsx`
5. Add camera permission handling
6. Implement file fallback for QR scanning
7. Connect sync flow in GuestDashboard
8. Add PIN verification after scan
9. Update GuestContext with updateGuestId action
10. Test full flow on mobile devices

## Todo

- [ ] Install qrcode.react and html5-qrcode
- [ ] Create components/guest/QrCodeModal.tsx
- [ ] Create hooks/useQrScanner.ts
- [ ] Create components/guest/QrScannerModal.tsx
- [ ] Add camera permission request
- [ ] Implement file upload fallback
- [ ] Add updateGuestId to GuestContext
- [ ] Connect complete sync flow
- [ ] Test on iOS Safari
- [ ] Test on Android Chrome
- [ ] Test camera fallback

## Success Criteria

- [ ] QR modal displays scannable code
- [ ] QR contains only ID (not PIN)
- [ ] Scanner requests camera permission
- [ ] Camera scanning works on mobile
- [ ] File fallback works when camera unavailable
- [ ] PIN verification required after scan
- [ ] Guest ID updates on successful sync
- [ ] Error handling for invalid QR codes
- [ ] All text in Vietnamese

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| HTTPS required for camera | High | Document in deployment guide, localhost exempt |
| iOS Safari camera issues | Medium | Test early, use file fallback |
| Old browser support | Low | Target modern browsers, show fallback |
| QR code not readable | Medium | Use level="H" error correction, good contrast |

## Unresolved Questions

1. Should QR have expiration time? (recommend: yes, 5 min TTL)
2. What if user scans their own QR? (recommend: detect and show warning)
3. Should we support multiple devices? (recommend: no for MVP, single device only)
