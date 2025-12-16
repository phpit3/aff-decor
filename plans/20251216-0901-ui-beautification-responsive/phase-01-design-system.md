# Phase 1: Design System Foundation

**Files**: `tailwind.config.js`, `src/index.css`
**Dependencies**: `npm install tailwindcss-animate`

## 1.1 Tailwind Config Updates

**File**: `/Users/phucvuong/Desktop/gocdecor/tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        coral: {
          50: "#fff5f5",
          100: "#ffe3e3",
          400: "#ff8787",
          500: "#ff6b6b",
          600: "#fa5252",
        },
        brand: {
          coral: "#ff6b6b",
          teal: "#4ecdc4",
          purple: "#a855f7",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "hotspot-pulse": "hotspotPulse 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        hotspotPulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,107,107,0.7)" },
          "50%": { boxShadow: "0 0 0 12px rgba(255,107,107,0)" },
        },
      },
      boxShadow: {
        coral: "0 4px 14px 0 rgba(255,107,107,0.39)",
        teal: "0 4px 14px 0 rgba(78,205,196,0.39)",
        purple: "0 4px 14px 0 rgba(168,85,247,0.39)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

## 1.2 CSS Variables & Utilities

**File**: `/Users/phucvuong/Desktop/gocdecor/src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-coral: 255 107 107;
    --color-teal: 78 205 196;
    --color-purple: 168 85 247;
    --safe-area-bottom: env(safe-area-inset-bottom, 0px);
  }

  /* Smooth scrolling when reduced motion not preferred */
  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
}

@layer components {
  /* Gradient backgrounds */
  .bg-gradient-vibrant {
    @apply bg-gradient-to-br from-rose-500 via-purple-500 to-teal-400;
  }

  .bg-gradient-soft {
    @apply bg-gradient-to-br from-rose-50 via-purple-50 to-teal-50;
  }

  /* Button variants */
  .btn-primary {
    @apply px-4 py-2 text-sm font-medium text-white rounded-lg
      bg-gradient-to-r from-coral-500 to-rose-500
      shadow-coral hover:shadow-lg
      transition-all duration-200
      hover:scale-105 active:scale-95
      motion-safe:hover:shadow-lg;
  }

  .btn-secondary {
    @apply px-4 py-2 text-sm font-medium rounded-lg
      bg-white text-slate-700 border border-slate-200
      hover:bg-slate-50 hover:border-slate-300
      transition-all duration-200
      active:scale-95;
  }

  .btn-icon {
    @apply flex items-center justify-center
      min-w-[44px] min-h-[44px]
      rounded-lg transition-colors duration-200;
  }

  /* Card styles */
  .card-glass {
    @apply backdrop-blur-md bg-white/80 border border-white/30
      rounded-2xl shadow-lg;
  }

  .card-vibrant {
    @apply bg-gradient-to-r from-coral-500 via-purple-500 to-teal-400
      p-[2px] rounded-xl;
  }
}

@layer utilities {
  /* Touch action for interactive areas */
  .touch-action-none {
    touch-action: none;
  }

  .touch-action-manipulation {
    touch-action: manipulation;
  }

  /* Safe area padding for mobile */
  .pb-safe {
    padding-bottom: max(1rem, var(--safe-area-bottom));
  }

  /* Min touch target */
  .touch-target {
    min-width: 44px;
    min-height: 44px;
  }
}
```

## 1.3 Verification Checklist

- [ ] Run `npm install tailwindcss-animate`
- [ ] Verify Tailwind rebuilds with new config
- [ ] Test custom colors: `bg-coral-500`, `text-brand-coral`
- [ ] Test animations: `animate-fade-in`, `animate-slide-up`
- [ ] Test shadows: `shadow-coral`, `shadow-teal`
- [ ] Test utilities: `.btn-primary`, `.card-glass`

## Notes

- Colors use OKLCH-compatible values for vibrant output
- All animations respect `motion-safe:` when used
- CSS variables enable runtime theming if needed later
- Safe area padding handles iPhone notch/home indicator
