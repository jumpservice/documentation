/** @type {import('tailwindcss').Config} */
const typography = require("@tailwindcss/typography");

module.exports = {
  darkMode: "class",
  content: [
    "./docs/**/*.{md,mdx}",
    "./src/**/*.{ts,tsx}",
    "./theme/**/*.{ts,tsx}",
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        /* DESIGN.md tokens */
        primary: "#2b937c",
        "primary-deep": "#087561",
        "primary-dark": "#087561",
        "primary-pressed": "#087561",
        "primary-cta": "#087561",
        "primary-cta-hover": "#2b937c",
        accent: "#1fb993",
        "primary-soft": "#e8f7f1",
        "brand-dark": "#087561",
        "brand-light": "#61eed0",
        "brand-soft": "#e8f7f1",
        canvas: "#ffffff",
        surface: "#f7faf9",
        "surface-soft": "#f7faf9",
        "surface-feature": "#e8f7f1",
        "hero-ink": "#10231d",
        forest: "#23694e",
        mint: "#61eed0",
        "hero-text": "#cfe0da",
        footer: "#0f251e",
        "teal-deep": "#10231d",
        "teal-mid": "#23694e",
        ink: "#172033",
        charcoal: "#172033",
        slate: "#34445c",
        steel: "#526783",
        stone: "#526783",
        muted: "#526783",
        hairline: "#dfe9e5",
        "hairline-soft": "#dfe9e5",
        "hairline-strong": "#dfe9e5",
        "signal-no": "#c1703c",
      },
      fontFamily: {
        sans: [
          "Source Han Sans SC",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "Hiragino Sans GB",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        control: "8px",
        card: "12px",
      },
      boxShadow: {
        "elev-1": "0 10px 28px rgba(24,43,77,0.06)",
        "elev-2": "0 18px 42px rgba(24,43,77,0.10)",
        action: "0 12px 26px rgba(43,147,124,0.24)",
        "action-hover": "0 16px 34px rgba(43,147,124,0.32)",
        brand: "0 18px 42px rgba(47,150,98,0.20)",
      },
      backgroundImage: {
        "ai-flow":
          "repeating-linear-gradient(90deg, rgba(34, 211, 238, 0.12) 0%, rgba(167, 139, 250, 0.2) 16.67%, rgba(232, 121, 249, 0.18) 33.33%, rgba(34, 211, 238, 0.12) 50%)",
      },
      animation: {
        scroll:
          "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
        "ai-colors": "ai-colors 6s linear infinite",
      },
      keyframes: {
        scroll: {
          to: {
            transform: "translate(calc(-50% - .5rem))",
          },
        },
        "ai-colors": {
          "0%": {
            backgroundPosition: "100% 50%",
            borderColor: "rgba(34, 211, 238, 0.7)",
          },
          "33%": {
            backgroundPosition: "67% 50%",
            borderColor: "rgba(167, 139, 250, 0.7)",
          },
          "66%": {
            backgroundPosition: "34% 50%",
            borderColor: "rgba(232, 121, 249, 0.7)",
          },
          "100%": {
            backgroundPosition: "0% 50%",
            borderColor: "rgba(34, 211, 238, 0.7)",
          },
        },
      },
    },
  },
  plugins: [typography],
};
