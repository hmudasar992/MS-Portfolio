import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "#EBEAED",
        primary: "#2A3CB7",
        secondary: "#191A15",
        grey: "#6B7280",
        gray: "#3C3C3C",
        "light-gray": "#425466",
        "primary-bg": "#6EBFF439",
        paragraph: "#40254F",
        "bg-text": "#EDEFFF",
        "box-dark": "#222223",
      },
      backgroundImage: {
        gradient:
          "radial-gradient(50% 50% at 50% 50%,rgba(110, 190, 244, 0.23) 0%, rgba(110, 191, 244, 0) 100%)",
      },
      fontFamily: {
        space: ["var(--font-sen)", "sans-serif"],
      },
      boxShadow: {
        custom: "0px 36px 105px 0px #2B384C1A",
        blog: "2.87px 4.3px 9.32px 0px #D7D7D740",
        "blog-hover": "2.87px 4.3px 24.32px 0px rgba(0, 0, 0, 0.30)",
      },
      animation: {
        slideIn: "slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "ring-effect": "ringPulse 1.5s infinite ease-out",
        "pulse-effect": "pulseScale 1.5s infinite",
        shimmer: "shimmer 2s infinite", // Added shimmer animation
      },
      keyframes: {
        slideIn: {
          "0%": { opacity: "0", transform: "translateY(-8px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        ringPulse: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
        pulseScale: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
        // Added shimmer keyframes
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
