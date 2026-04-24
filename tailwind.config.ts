import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f2efe8",
        "paper-dark": "#ebe7dd",
        bone: "#e2dccf",
        ash: "#c5beae",
        stone: "#8a8377",
        graphite: "#3a3631",
        ink: "#0e0d0b",
        "ink-soft": "#1a1815",
        vermillion: "#ff4a1c",
        "vermillion-deep": "#d63a13",
        acid: "#e9ff4f",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "EB Garamond", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      transitionTimingFunction: {
        rubber: "cubic-bezier(0.16, 1, 0.3, 1)",
        precise: "cubic-bezier(0.32, 0.72, 0, 1)",
        snap: "cubic-bezier(0.85, 0, 0.15, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
