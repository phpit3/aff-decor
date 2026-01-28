# QR Code Libraries Research: React/Next.js

## 1. qrcode.react - QR Generation

### Installation & Basic Usage
```bash
npm install qrcode.react
```

```typescript
import QRCode from 'qrcode.react';

export function QRCodeGenerator({ value }: { value: string }) {
  return (
    <QRCode
      value={value}
      size={256}
      level="H"
      includeMargin={true}
    />
  );
}
```

### Customization Options
| Option | Type | Default | Notes |
|--------|------|---------|-------|
| `value` | string | - | QR data (URL, text, PIN) |
| `size` | number | 128 | Canvas/image size (px) |
| `level` | 'L'\|'M'\|'H'\|'Q' | 'L' | Error correction (L=~7%, H=~30%) |
| `includeMargin` | boolean | false | Quiet zone (4 modules) |
| `fgColor` | string | '#000000' | Foreground color |
| `bgColor` | string | '#ffffff' | Background color |
| `quietZone` | number | 0 | Margin size (modules) |
| `renderAs` | 'canvas'\|'svg' | 'canvas' | Output format |

### Logo Embedding Pattern
```typescript
export function QRWithLogo({ value, logo }: { value: string; logo: string }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="relative w-64 h-64">
      <QRCode value={value} size={256} />
      <img
        src={logo}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded"
        alt="logo"
      />
    </div>
  );
}
```

### TypeScript Support
- Native ESM + TypeScript support
- Ref-based download: `qrCodeRef.current?.querySelector('canvas')?.toDataURL()`
- Bundle impact: ~4KB gzipped

---

## 2. html5-qrcode - QR Scanning

### Installation & Setup
```bash
npm install html5-qrcode
```

### React Integration Hook
```typescript
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect, useRef } from 'react';

export function QRScanner({ onScan }: { onScan: (text: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    scannerRef.current = new Html5QrcodeScanner(
      containerRef.current.id,
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
        useBarCodeDetectorIfAvailable: true,
      },
      false
    );

    scannerRef.current.render(
      (decodedText) => {
        onScan(decodedText);
        scannerRef.current?.pause();
      },
      () => {} // Error handler
    );

    return () => {
      scannerRef.current?.clear().catch(console.error);
    };
  }, [onScan]);

  return <div id="qr-reader" ref={containerRef} />;
}
```

### Camera Permissions Handling
```typescript
async function requestCameraPermission(): Promise<boolean> {
  try {
    const permission = await navigator.permissions.query({
      name: 'camera'
    });
    if (permission.state === 'denied') return false;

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

### Mobile Browser Compatibility
- iOS 14.5+: Full WebRTC camera access
- Android 5+: Camera permission via `navigator.mediaDevices`
- HTTPS required (except localhost)
- Fallback: File-based QR scanning when camera unavailable

---

## 3. PWA & Mobile Web Best Practices

### Performance Optimization
1. **Lazy load QR scanner** - Import on-demand, not app boot
2. **Canvas vs SVG**: Use canvas for generation (smaller), SVG for complex rendering
3. **Error correction level**: Use 'M' (15%) for PIN codes, 'H' (30%) for URLs
4. **Device permissions**: Request on-demand, provide fallback UI

### Error Handling Pattern
```typescript
async function scanWithFallback(onResult: (text: string) => void) {
  try {
    const supported = await Html5QrcodeScanner.canScanUrl();
    if (!supported) throw new Error('Camera unavailable');

    // Proceed with camera scanning
  } catch {
    // Fallback: Manual text input
    return showManualInputDialog(onResult);
  }
}
```

### PWA Storage Pattern
- **QR history**: IndexedDB (persistent across sessions)
- **Scanned PINs**: sessionStorage (cleared on app close)
- **Downloaded QRs**: Cache API for offline access

---

## Summary Table

| Feature | qrcode.react | html5-qrcode |
|---------|--------------|--------------|
| **Bundle Size** | ~4KB | ~20KB |
| **TypeScript** | Native ✓ | Partial (types in DefinitelyTyped) |
| **Mobile Ready** | ✓ | ✓ (iOS 14.5+, Android 5+) |
| **HTTPS Required** | ✗ | ✓ (camera only) |
| **Error Correction** | L, M, H, Q | Auto-detected |
| **Camera Access** | ✗ | ✓ |
| **Use Case** | Generate QR codes | Scan QR codes |

---

## Recommendations for Guest Auth PIN System

1. **QR Generation**: Use `qrcode.react` with level='H' for PIN resilience
2. **QR Scanning**: Use `html5-qrcode` with camera fallback to text input
3. **Mobile**: Ensure HTTPS in production, provide camera permission prompt
4. **Offline**: Cache QR images via Service Worker for PWA reliability
5. **Security**: Encode PINs with TTL in QR data structure

