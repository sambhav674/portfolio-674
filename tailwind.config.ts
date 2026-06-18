import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)"], display: ["var(--font-display)"] },
      colors: { ink: "#07070a", acid: "#b7ff3c", cyan: "#58e8ff", violet: "#9b7bff" },
      boxShadow: { glow: "0 0 50px rgba(183,255,60,.12)" }
    }
  },
  plugins: []
} satisfies Config;
