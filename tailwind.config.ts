import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        border: "var(--border)",
        highlight: "var(--highlight)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)"
      },
      fontFamily: {
        sans: ["var(--font-studio-sans)", "Avenir Next", "Helvetica", "sans-serif"],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace"
        ],
        serif: ["var(--font-editorial-serif)", "Iowan Old Style", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(100, 100, 150, 0.1)"
      }
    }
  }
} satisfies Config;
