import type { Config } from "tailwindcss";

/**
 * Design tokens for Vestra.
 * Palette follows the Pixio reference (cream canvas, ink buttons, saffron accent)
 * but with original brand values.
 */
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", md: "2rem" }, screens: { "2xl": "1440px" } },
    extend: {
      colors: {
        cream: "#FFF8EE",
        ink: "#111111",
        saffron: "#FFC21A",
        blush: "#F6C7D0",
        lilac: "#B9A7F2",
        sage: "#BFD8B8",
        sky: "#BFE3F5",
        line: "#E8E1D6",
      },
      fontFamily: {
        display: ['"Unbounded"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.75rem" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "spin-slow": "spinSlow 14s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
