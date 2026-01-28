/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts}",
    "./lib/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Teal palette derived from Goc Decor logo
        teal: {
          50: "#F8FDFE",   // Near white from logo
          100: "#D4F4FB",  // Light accent from logo
          200: "#B0EAF9",  // Light accent from logo
          300: "#7DD8ED",  // Interpolated
          400: "#4AC5E0",  // Interpolated
          500: "#177F9A",  // Primary medium from logo
          600: "#19697D",  // Medium from logo
          700: "#0F5B6E",  // Medium-dark from logo
          800: "#0E4654",  // Darker from logo
          900: "#082A32",  // Darkest from logo
          950: "#061E24",  // Extra dark for contrast
        },
        brand: {
          primary: "#177F9A",   // Main teal from logo
          secondary: "#19697D", // Darker teal
          dark: "#082A32",      // Darkest teal
          light: "#B0EAF9",     // Light teal accent
          accent: "#4AC5E0",    // Vibrant teal accent
        },
      },
      animation: {
        "shake": "shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "hotspot-pulse": "hotspotPulse 2s infinite",
        "gradient-shift": "gradientShift 3s ease infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "border-flow": "borderFlow 3s linear infinite",
        // New entrance animations
        "slide-in-up": "slideInUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        "bounce-in": "bounceIn 0.5s ease-out forwards",
        "count-up": "countUp 0.4s ease-out forwards",
        "float": "float 3s ease-in-out infinite",
        "float-slow": "float 4s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.4s ease-out forwards",
      },
      keyframes: {
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-4px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(4px)" },
        },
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
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(23,127,154,0.7)" },
          "50%": { boxShadow: "0 0 0 12px rgba(23,127,154,0)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 15px rgba(74,197,224,0.4), 0 0 30px rgba(23,127,154,0.2)" },
          "50%": { boxShadow: "0 0 25px rgba(74,197,224,0.6), 0 0 50px rgba(23,127,154,0.3)" },
        },
        borderFlow: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "200% 0%" },
        },
        // New entrance keyframes
        slideInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        bounceIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "50%": { transform: "scale(1.05)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.02)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        teal: "0 4px 14px 0 rgba(23,127,154,0.35)",
        "teal-lg": "0 10px 25px -3px rgba(23,127,154,0.3)",
        "teal-glow": "0 0 20px rgba(23,127,154,0.4)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
