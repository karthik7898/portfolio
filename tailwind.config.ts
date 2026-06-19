import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-inter)"], display: ["var(--font-display)"] },
      colors: { ink: "#07070a", violet: "#8b5cf6", electric: "#38bdf8" },
      animation: {
        grid: "grid 18s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        grid: { to: { backgroundPosition: "80px 80px" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-16px)" } },
        shimmer: { to: { backgroundPosition: "200% center" } },
      },
    },
  },
  plugins: [],
} satisfies Config;
