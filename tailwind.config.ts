import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F3EC", navy: "#0F2A33", brass: { DEFAULT: "#B08D57", deep: "#8A6B3A" },
        stone: { 50: "#F1EEE8", 200: "#DDD8CE", 400: "#A39E94", 600: "#6B675F" },
      },
      fontFamily: { serif: ["var(--font-serif)", "var(--font-ar)", "serif"], sans: ["var(--font-sans)", "var(--font-ar)", "sans-serif"] },
      letterSpacing: { eyebrow: "0.18em" },
    },
  },
} satisfies Config;
