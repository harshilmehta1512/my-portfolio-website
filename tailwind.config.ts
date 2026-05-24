import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#533afd",
          deep: "#4434d4",
          press: "#2e2b8c",
          soft: "#665efd",
          "bg-subdued-hover": "#b9b9f9",
        },
        brand: {
          "dark-900": "#1c1e54",
        },
        ink: {
          DEFAULT: "#0d253d",
          secondary: "#273951",
          mute: "#64748d",
        },
        canvas: {
          DEFAULT: "#ffffff",
          soft: "#f6f9fc",
          cream: "#f5e9d4",
        },
        hairline: "#e3e8ee",
        ruby: "#ea2261",
        magenta: "#f96bee",
        "shadow-blue": "#003770",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      letterSpacing: {
        "display-xl": "-1.4px",
        "display-lg": "-1.0px",
        "display-md": "-0.6px",
        "display-sm": "-0.2px",
      },
      borderRadius: {
        pill: "9999px",
      },
      backdropBlur: {
        navbar: "12px",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 30s linear infinite",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "clip-up": "clipUp 0.4s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "radial-pulse": "radialPulse 8s ease-in-out infinite",
        cursor: "cursor 1s step-end infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        clipUp: {
          "0%": { clipPath: "inset(0 0 0 0)" },
          "100%": { clipPath: "inset(0 0 100% 0)" },
        },
        radialPulse: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        cursor: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#273951",
            a: {
              color: "#533afd",
              "&:hover": { color: "#4434d4" },
            },
            h1: { color: "#0d253d", fontWeight: "300" },
            h2: { color: "#0d253d", fontWeight: "300" },
            h3: { color: "#0d253d" },
            code: {
              color: "#533afd",
              backgroundColor: "#f6f9fc",
              padding: "0.2em 0.4em",
              borderRadius: "4px",
            },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
